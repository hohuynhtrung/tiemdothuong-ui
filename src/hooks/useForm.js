import { useState } from "react";
import toast from "react-hot-toast";
import { errorMessage } from "../lib/api";

export function useForm(schema, initial, onSubmit) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const field = (name) => ({
    name,
    value: values[name],
    error: errors[name]?.[0],
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
  });

  async function handleSubmit(e) {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) return setErrors(parsed.error.flatten().fieldErrors);
    setErrors({});
    setLoading(true);
    try {
      await onSubmit(parsed.data);
    } catch (err) {
      setErrors(err.response?.data?.details ?? {});
      toast.error(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return { values, field, handleSubmit, loading };
}
