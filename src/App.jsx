import { useForm } from "react-hook-form";
import "./App.css";

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors , isSubmitting},
  } = useForm();

  async function onSubmit(data) {
    await new Promise((resolve)=>setTimeout(resolve, 5000))
    console.log("Submitting the form", data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <div>
          <label>First Name:</label>
          <input className={errors.firstName? "input-error":""}
            {...register("firstName", {
              required: "*First Name is missing*",
              minLength: {
                value: 2,
                message: "First name must be 2 characters long",
              },
              maxLength: {
                value: 20,
                message: "First name cannot be longer than 20 characters",
              },
            })}
          />
          {errors.firstName && (
            <p style={{ color: "red", marginTop: "4px", fontSize: "14px" }}>
              {errors.firstName.message}
            </p>
          )}
        </div>
        <br />
        <div>
          <label>Middle Name:</label>
          <input className={errors.middleName? "input-error":""}
            {...register("middleName", {
              required: "*Middle Name is missing*",
              minLength: {
                value: 4,
                message: "Middle name must be 4 characters long",
              },
              maxLength: {
                value: 20,
                message: "Middle name cannot exceed 20 characters",
              },
            })}
          />
          {errors.middleName && (
            <p style={{ color: "red", fontSize: "14px", marginTop: "4px" }}>
              {errors.middleName.message}
            </p>
          )}
        </div>
        <br />
        <div>
          <label>Last Name:</label>
          <input className={errors.lastName? "input-error":""}
            {...register("lastName", {
              required: "*You missed the Last Name*",
              minLength: {
                value: 5,
                message: "Last name must be at least 5 characters long",
              },
              maxLength: {
                value: 20,
                message: "Last name cannot be longer than 20 characters",
              },
            })}
          />
          {errors.lastName && (
            <p style={{ color: "red", fontSize: "14px", marginTop: "4px" }}>
              {errors.lastName.message}
            </p>
          )}
        </div>
        <br />
        <div>
          <label>Address:</label>
          <input className={errors.address? "input-error":""}
            {...register("address", {
              required: "*Address is missing*",
              minLength: {
                value: 3,
                message: "Address must be at least 3 characters long",
              },
              maxLength: {
                value: 50,
                message: "Address cannot exceed 50 characters",
              },
            })}
          />
          {errors.address && (
            <p style={{ color: "red", fontSize: "14px", marginTop: "4px" }}>
              {errors.address.message}
            </p>
          )}
        </div>
        <br />

        <div>
          <label>Phone Number:</label>
          <input  className={errors.phoneNumber? "input-error":""}
            {...register("phoneNumber", {
              required: "*Phone Number is missing*",
              pattern: {
                value: /^\+977\s\d{3}-\d{4}$/, // Match the pattern +977 XXX-XXXX
                // message: "Phone number must be in the format +977 XXX-XXXX",
              },
            })}
            // placeholder="+977 xxx-xxxx"
            type="tel"
             defaultValue="+977 "
             maxLength={16}

          />
          {errors.phoneNumber && (
            <p style={{ color: "red", fontSize: "14px", marginTop: "4px" }}>
              {errors.phoneNumber.message}
            </p>
          )}
        </div>
        <br />

        <input type="submit"  disabled={isSubmitting} value={isSubmitting? "Submitting" :"submit"}/>
      </div>
    </form>
  );
}

export default App;
