"use client";

import { useState } from "react";
import "./Toggle.scss";

interface ToggleProps {
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean
    size?: 'sm' | 'md' | 'lg'
}

const Toggle: React.FC<ToggleProps> = ({
    checked,
    defaultChecked = false,
    onChange,
    disabled = false,
    size = "md",
}) => {
    const [internalChecked, setInternalChecked] = useState<boolean>(defaultChecked);

    const isControlled = checked !== undefined;
    const isChecked = isControlled ? checked : internalChecked;

    const handleToggle = () => {
        if (disabled) return;

        const newValue = !isChecked;

        if (!isControlled) {
            setInternalChecked(newValue);
        }

        onChange?.(newValue);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleToggle();
        }
    };

    return <button
        role="switch"
        aria-checked={isChecked}
        disabled={disabled}
        tabIndex={0}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={`toggle toggle--${size} ${isChecked ? 'toggle--on' : ''} ${disabled ? 'toggle-disabled' : ''}`}
    >
        <span className="toggle__thumb" />
    </button>
}


export default Toggle;