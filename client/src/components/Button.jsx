import React ,{memo}from "react";



const Button = ({
	text,
	textColor = 'text-white',
	bgColor = 'bg-blue-600 hover:bg-blue-700',
	rounded = 'rounded',
	ICafer,
	OnClick,
	fullWidth,
	disabled = false,
	loading = false,
}) => {
	return (
		<button
			type="button"
			className={`px-4 py-2 font-semibold ${textColor} ${bgColor} ${rounded} ${fullWidth ? 'w-full' : ''} outline-none flex items-center gap-2 justify-center shadow transition-all duration-150 focus:ring-2 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed`}
			onClick={OnClick}
			disabled={disabled || loading}
		>
			{loading && (
				<svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>
			)}
			{text}
			{ICafer && <ICafer />}
		</button>
	);
};

export default memo(Button);
