"use client";

import { Amplify } from "aws-amplify";
import { OptionsObject, useSnackbar } from "notistack";
import { MouseEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";

export function useUpdatedAt(name: string) {
    const [updatedAt, setUpdatedAt] = useState(name);
    const update = useCallback(() => {
        setUpdatedAt(name + (new Date()).getTime().toString())
    }, [name]);
    return [updatedAt, update] as [string, () => void];
}

export function useEnqueueSnackbar() {
    const { enqueueSnackbar } = useSnackbar();
    const func = useCallback((message: string, options: OptionsObject) => {
        enqueueSnackbar(message, { ...options });
    }, [enqueueSnackbar]);
    return func;
}

export function useMenu() {
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const openHandler = useCallback((event: MouseEvent<HTMLElement>) => setAnchorEl(event.target as HTMLElement), []);
    const closeHandler = useCallback(() => setAnchorEl(null), []);
    const withClose = useCallback((callback: () => void) => {
        return () => {
            callback();
            closeHandler();
        };
    }, [closeHandler]);

    return {
        anchorEl,
        setAnchorEl,
        openHandler,
        closeHandler,
        withClose,
        isOpened: !!anchorEl,
        // buttonProps: {
        //     onClick: (event: MouseEvent<HTMLElement>) => setAnchorEl(event.target as HTMLElement),
        // },
        menuProps: {
            open: !!anchorEl,
            anchorEl: anchorEl,
            onClose: () => setAnchorEl(null),
        },
    };
}

/**
 * elementRefで参照している要素の下端からウィンドウの描画領域の下端までの高さをcontentsHeightで返す。
 */
export function useContentsHeight(defaultHeight: number = 900) {
    const elementRef = useRef<HTMLElement>();
    const [contentsHeight, setContentsHeight] = useState(defaultHeight);
    const [redo, setRedo] = useState(0);

    useEffect(() => {
        function updateContentsHeight() {
            if (typeof window === "undefined") return;

            try {
                const elem = elementRef.current;
                if (!elem) throw new Error("element does not exist");
                const height = window.innerHeight - (elem.offsetTop + elem.clientHeight);
                if (Number.isNaN(height)) throw new Error("height is NaN");
                setContentsHeight(x => height);
            } catch(error) {
                setContentsHeight(window.innerHeight);
                setRedo(x => x + 1);  // エラー発生時に値を変更して、もういちどeffectを実行する
            }
        }

        updateContentsHeight();

        window.addEventListener("resize", updateContentsHeight);

        return () => window.removeEventListener("resize", updateContentsHeight);
    }, [redo]);

    return {
        elementRef,
        contentsHeight,
    };
}

export function useDialogStateWithData<T extends unknown>() {
    const [isOpened, setIsOpened] = useState(false);
    const [data, setData] = useState<T | null>(null);

    const open = useCallback((value: T) => {
        setData(value);
        setIsOpened(true);
    }, []);
    const close = useCallback(() => {
        setIsOpened(false);
        setData(null);
    }, []);

    return {
        isOpened,
        open,
        close,
        data,
    };
}

export function useEnvName() {
    const env = useMemo(() => {
        const s3bucket = Amplify.getConfig().Storage?.S3.bucket ?? "";
        const tokens = s3bucket.split("-");
        if (tokens.length === 0) {
            return "";
        }
        return tokens.at(-1);
    }, []);
    return env;
}
