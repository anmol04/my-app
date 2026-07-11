import { RefObject, useEffect } from "react";

const useClickOutside = (ref: RefObject<HTMLElement | null>, handler: () => void) => {

    useEffect(() => {
        const listner = (event: MouseEvent) => {
            if (!ref.current || !ref.current.contains(event.target as Node)) {
                return;
            }

            handler();
        }

        document.addEventListener('mousedown', listner);

        return () => document.removeEventListener('mousedown', listner);
    }, [ref, handler])
};

export default useClickOutside;