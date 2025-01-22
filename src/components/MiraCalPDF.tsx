"use client";

import { FC } from "react";

type MiraCalPDFProps = {
    url: string,
    width: string,
    height: string,
};

export const MiraCalPDF: FC<MiraCalPDFProps> = ({ url, width, height }) => {
    return (
        <object data={url} type="application/pdf" width={width} height={height} />
    );
};
