import { forwardRef } from "react";
// export default function Input({className,type,onSubmit,onChange,placeholder}){
//     return(
//         <input
//         type={type}
//         className={className}
//         onSubmit={onSubmit}
//         onChange={onChange}
//         placeholder={placeholder}
//         />
//     )
// }

const Input = forwardRef((props, ref) => {
  return (
    <input
      // type={type}
      // className={className}
      // onSubmit={onSubmit}
      // onChange={onChange}
      // placeholder={placeholder}
      {...props}
      ref={ref}
    />
  );
});

export default Input;
