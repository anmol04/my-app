interface ProgressBarProps {
    value: number;
    max?: number;
    height?: string;
}

const ProgressBar = ({
    value,
    max = 100,
    height = 'h-10'
}: ProgressBarProps) => {
    const percentage = (value / max) * 100;

    return <div className={`${height} rounded-4xl bg-gray-200 overflow-hidden`}>
        <div
            className="bg-blue-500 h-full transition-all duration-500 ease-in-out"
            aria-valuenow={value}
            aria-valuemin={0}
            aria-valuemax={max}
            style={{ width: `${percentage}%` }}
        />
        
    </div>
    
};


export default ProgressBar;