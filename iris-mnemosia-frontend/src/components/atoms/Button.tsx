import clsx from "clsx"
import type { ReactNode } from "react"

interface ButtonProps {
    onClick?: () => void
    children: ReactNode
    className?: string
    variant?: "TEAL" | "CHAMPAGNE"
}

export default function Button({ onClick, children, variant }: ButtonProps) {
    // TODO: RG2A
    
    return (
        <button
            role="button"
            type="button"
            onClick={onClick}
            className={clsx("p-3 rounded-md", {
                "bg-accent-primary text-accent-primary-text": variant === "TEAL" || !variant,
                "bg-accent-secondary text-accent-secondary-text": variant === "CHAMPAGNE"
            })}
        >
            {children}
        </button>
    )
}