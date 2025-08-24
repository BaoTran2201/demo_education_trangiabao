import React ,{memo} from "react";

const InputForm = ({ label, id = 'input', type = 'text', value, onChange, placeholder }) => {
	return (
		<div className="flex flex-col gap-1 mb-2">
			<label htmlFor={id} className="text-sm font-medium text-gray-700 mb-1">{label}</label>
			<input
				className="outline-none bg-blue-50 border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 p-2 rounded-md w-full shadow-sm transition-all"
				type={type}
				id={id}
				value={value}
				onChange={onChange}
				placeholder={placeholder}
			/>
		</div>
	);
}
export default memo(InputForm);
