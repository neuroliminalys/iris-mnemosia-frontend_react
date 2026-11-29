interface IconProps {
    className?: string
    imagePath: string
}

export default function Icon({className, imagePath}: IconProps) {
    return (
        <div className="w-50 rounded-full">
            <img src="imagePath" alt="Icon" />
        </div>
    )
}