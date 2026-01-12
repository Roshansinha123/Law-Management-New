const InputField = ({ label, type = "text", name, value, onChange, options }) => {
    return (
      <div className="flex items-center gap-10">
        <label className="w-32 font-medium mr-4">{label}</label> {/* Added margin-right to the label */}
        {type === "select" ? (
          <select
            name={name}
            value={value}
            onChange={onChange}
            className="w-[437px] h-[50px] rounded-[10px] border-[1px] border-gray-300 px-[15px] py-[10px] gap-[10px]"
          >
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ) : (
          <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            className="w-[437px] h-[50px] rounded-[10px] border-[1px] border-gray-300 px-[15px] py-[10px] gap-[10px]"
          />
        )}
      </div>
    );
  };
  
  export default InputField;
  