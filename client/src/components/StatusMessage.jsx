// Shared empty and error state
const StatusMessage = ({ title, message, actionLabel, onAction, isError }) => {
    return (
        <div role={isError ? 'alert' : 'status'} className='flex flex-col items-center text-center w-full border border-gray-200 rounded-xl bg-white px-6 py-14'>
            <p className='font-playfair text-2xl text-gray-800'>{title}</p>
            <p className='text-sm md:text-base text-gray-500 mt-2 max-w-md'>{message}</p>
            {actionLabel && (
                <button onClick={onAction} className='mt-6 px-5 py-2.5 text-sm font-medium border border-gray-300 rounded bg-white hover:bg-gray-50 transition-all cursor-pointer'>
                    {actionLabel}
                </button>
            )}
        </div>
    )
}

export default StatusMessage
