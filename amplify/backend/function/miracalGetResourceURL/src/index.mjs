/* Amplify Params - DO NOT EDIT
	API_MIRACAL_GRAPHQLAPIENDPOINTOUTPUT
	API_MIRACAL_GRAPHQLAPIIDOUTPUT
	ENV
	REGION
	STORAGE_MIRACALSTORAGE_BUCKETNAME
Amplify Params - DO NOT EDIT */

import crypto from '@aws-crypto/sha256-js';
import { defaultProvider } from '@aws-sdk/credential-provider-node';
import { SignatureV4 } from '@aws-sdk/signature-v4';
import { HttpRequest } from '@aws-sdk/protocol-http';
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { default as fetch, Request } from 'node-fetch';

const GRAPHQL_ENDPOINT = process.env.API_MIRACAL_GRAPHQLAPIENDPOINTOUTPUT;
const AWS_REGION = process.env.AWS_REGION || 'us-east-1';
const BUCKETNAME = process.env.STORAGE_MIRACALSTORAGE_BUCKETNAME;
const { Sha256 } = crypto;

export const courseUserInfosByUserIdAndCourseId = /* GraphQL */ `query CourseUserInfosByUserIdAndCourseId(
  $userId: ID!
  $courseId: ModelIDKeyConditionInput
  $sortDirection: ModelSortDirection
  $filter: ModelCourseUserInfoFilterInput
  $limit: Int
  $nextToken: String
) {
  courseUserInfosByUserIdAndCourseId(
    userId: $userId
    courseId: $courseId
    sortDirection: $sortDirection
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      id
      userId
      courseId
      beginDate
      endDate
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
`;

/**
 * @param {import('@types/aws-lambda').AppSyncIdentityCognito} identity 
 * @param {string} filePath 
 */
async function getResourceUrl(identity, filePath) {
  const courseId = getCourseId(filePath);
  const authorized = await isAuthorized(identity, courseId);
  if (!authorized) {
    throw new Error('not authorized');
  }

  const s3Client = new S3Client({
    region: AWS_REGION
  });
  const command = new GetObjectCommand({
    Bucket: BUCKETNAME,
    Key: filePath
  });
  const url = await getSignedUrl(s3Client, command, { expiresIn: 900 });
  return url;
}

/**
 * @param {string} filePath 
 */
function getCourseId(filePath) {
  const tokens = filePath.split('/');
  if (tokens.length < 5) {
    throw new Error(`invalid filePath: "${filePath}"`);
  }
  return tokens[1];
}

/**
 * @param {import('@types/aws-lambda').AppSyncIdentityCognito} identity 
 * @param {string} courseId 
 */
async function isAuthorized(identity, courseId) {
  // 管理者なら認証OK
  if (identity.groups?.includes('admins')) {
      return true;
  }

  // CourseUserInfoからデータを取得して受講者かどうか判定する
  let ret = false;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const userId = identity.username;

  /** @type {string | undefined} */
  let nextToken = undefined;
  do {
    const response = await graphqlAccess(userId, courseId, nextToken);
    //console.log(`graphqlAccess: ${JSON.stringify(response)}`);
    let breakDo = false;
    const items = response.data?.courseUserInfosByUserIdAndCourseId?.items ?? [];
    for(let i = 0; i < items.length; ++i) {
      const data = items[i];
      if (data?.courseId === courseId) {
        breakDo = true;
        if (!!data?.beginDate) {
          const beginDate = new Date(data.beginDate);
          if (today < beginDate) {
            break;
          }
        }
        if (!!data?.endDate) {
          const endDate = new Date(data.endDate);
          if (today > endDate) {
            break;
          }
        }
        ret = true;
        break;
      }
    }
    if (breakDo) {
      break;
    }
    nextToken = response.data?.courseUserInfosByUserIdAndCourseId?.nextToken;
  } while(!!nextToken);

  return ret;
}

/**
 * @param {string} userId 
 * @param {string | undefined} nextToken 
 */
async function graphqlAccess(userId, courseId, nextToken) {
  const endpoint = new URL(GRAPHQL_ENDPOINT);

  const signer = new SignatureV4({
    credentials: defaultProvider(),
    region: AWS_REGION,
    service: 'appsync',
    sha256: Sha256
  });

  const requestToBeSigned = new HttpRequest({
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      host: endpoint.host
    },
    hostname: endpoint.host,
    body: JSON.stringify({
      query: courseUserInfosByUserIdAndCourseId,
      variables: {
        userId,
        courseId: { eq: courseId },
        nextToken
      }
    }),
    path: endpoint.pathname
  });

  const signed = await signer.sign(requestToBeSigned);
  const request = new Request(endpoint, signed);
  const response = await fetch(request);
  const body = await response.json();
  return body;
}

/**
 * @type {import('@types/aws-lambda').AppSyncResolverHandler}
 */
 export const handler = async (event) => {
  console.log(`EVENT: ${JSON.stringify(event)}`);
  const identity = event.identity;
  const filePath = event.arguments?.filePath;
  const url = await getResourceUrl(identity, filePath);
  //console.log(`BODY: ${JSON.stringify(url)}`);
  return url;
};
