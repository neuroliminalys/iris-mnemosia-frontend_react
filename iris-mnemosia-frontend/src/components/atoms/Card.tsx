import type { ReactNode } from "react"

interface CardProps {
    className?: string
    children?: ReactNode
    onClick: () => void
}

export default function Card({ className, children, onClick }: CardProps) {
    return (
        <section className="">

        </section>
    )
}