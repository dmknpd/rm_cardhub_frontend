import { FormField } from "../../../components/ui/FormField";

export const LoginForm = () => {
  return (
    <div className="flex flex-col">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className=" text-center text-2xl/9 font-bold tracking-tight text-white">
          Login
        </h2>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-sm">
        <form action="#" method="POST" className="space-y-6">
          <FormField label="Email" type="email" required />

          <FormField label="Password" type="password" required />

          <div>
            <button className="btn btn-soft bg-turquoise-600 hover:bg-turquoise-500 w-full">
              Login
            </button>
          </div>
        </form>

        <div className="mt-10 text-center">
          <a
            href="#"
            className="font-semibold text-turquoise-400 hover:text-turquoise-300"
          >
            Don’t have an account?
          </a>
        </div>
      </div>
    </div>
  );
};
