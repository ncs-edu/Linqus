"use client";

import { FC } from "react";

type LinqusPDFProps = {
    url: string,
    width: string,
    height: string,
};

export const LinqusPDF: FC<LinqusPDFProps> = ({ url, width, height }) => {
    return (
        <object data={url} type="application/pdf" width={width} height={height} />
    );
};
