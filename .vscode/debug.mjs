import { handler } from "../amplify/backend/function/linqusGetResourceURL/src/index.mjs";
import event from "../amplify/backend/function/linqusGetResourceURL/src/event.json" assert {type: 'json'};

(async function(){

    // invoke
    const response = await handler(event);

    console.log(response);
})();
