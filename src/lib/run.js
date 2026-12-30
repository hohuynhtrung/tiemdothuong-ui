import toast from "react-hot-toast";
import { errorMessage } from "./api";

// gọi API và hiện toast, trả về true nếu thành công
export async function run(action, message) {
  try {
    await action();
    if (message) toast.success(message);
    return true;
  } catch (err) {
    toast.error(errorMessage(err));
    return false;
  }
}
