import { useForm } from "react-hook-form";

const Form = ({ setUsers, setToggle, update, setUpdate }) => {

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      name: update.name,
      email: update.email,
      mobile_No: update.mobile_No,
      image: update.image,
    },
  });
  
  const isEditing = Boolean(update && update.email);

  const handleForm = (data) => {
    if (isEditing) {
      setUsers((prev) =>
        prev.map((user) => {
          const isTarget = update.id
            ? user.id === update.id
            : user.email === update.email;

          return isTarget ? { ...user, ...data } : user;
        }),
      );
    } else {
      setUsers((prev) => [...prev, data]);
    }
    setUpdate({})
    reset();
    setToggle((prev) => !prev);
  };

  return (
    <div className="flex flex-col items-center  h-auto rounded-sm gap-6 border-2 border-white p-4 ">
      <h1 className="text-white text-lg">
        {isEditing ? "Update User" : "Create User"}
      </h1>
      <form
        onSubmit={handleSubmit(handleForm)}
        className="flex w-90 flex-col gap-3 p-4 "
      >
        <input
          {...register("name", {
            required: "Naam bata na padhega...",
            minLength: {
              value: 5,
              message: "Bhai Name Minimum 5 letter ka chahiye...",
            },
            pattern: {
              value: /^\S(?:.*\S)?$/,
              message: "Name cannot start or end with a blank space.",
            },
          })}
          className="p-2  text-white  rounded outline-0 border border-white"
          type="text"
          placeholder="Name..."
        />
        {errors.name && <p className="text-red-400"> {errors.name.message} </p>}
        <input
          {...register("email", {
            required: "Email bata na padhega...",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email address.",
            },
          })}
          className="p-2 text-white  rounded outline-0 border border-white"
          type="email"
          placeholder="Email..."
        />
        {errors.email && (
          <p className="text-red-400">{errors.email.message} </p>
        )}
        <input
          {...register("mobile_No", {
            required: "Mobile Number bata na padhega...",
            // minLength:10,
            // maxLength:10
            minLength: {
              value: 10,
              message: "Bhai Minimum lenght 10 chahiye....",
            },
            maxLength: {
              value: 10,
              message: "Bhai Maximum lenght 10 chahiye....",
            },
          })}
          className="p-2  text-white rounded outline-0 border border-white"
          type="number"
          placeholder="Mobile N0..."
        />
        {errors.mobile_No && (
          <p className="text-red-400">{errors.mobile_No.message} </p>
        )}
        <input
          {...register("image", {
            required: "Image ka URL dena padhega...",
          })}
          className="p-2  text-white rounded outline-0 border border-white"
          type="url"
          placeholder="Image..."
        />
        {errors.image && (
          <p className="text-red-400">{errors.image.message} </p>
        )}
        <button className="p-2 mt-5 bg-blue-500 text-white rounded cursor-pointer">
          {isEditing ? "Update User" : "Add User"}
        </button>
      </form>
    </div>
  );
};

export default Form;
