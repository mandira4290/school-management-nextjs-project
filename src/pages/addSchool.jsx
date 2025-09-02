import { useForm } from 'react-hook-form';
import { useState } from 'react';

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      // Append text fields
      formData.append("name", data.name);
      formData.append("address", data.address);
      formData.append("city", data.city);
      formData.append("state", data.state);
      formData.append("contact", data.contact);
      formData.append("email_id", data.email_id);

      // Append image file (take first file)
      if (data.image && data.image[0]) {
        formData.append("image", data.image[0]);
      }

      const res = await fetch('/api/schools/add-school', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error("Server Error: " + text);
      }

      const result = await res.json();
      setMessage(result.message);
      reset(); // clear the form
    } catch (error) {
      console.error("Form submission failed:", error);
      setMessage("Submission failed: " + error.message);
    }
  };

  return (
    <div className="form-container">
      <h2>Add School</h2>
      <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
        <input {...register("name", { required: true })} placeholder="School Name" />
        {errors.name && <span>Name is required</span>}

        <input {...register("address", { required: true })} placeholder="Address" />
        {errors.address && <span>Address is required</span>}

        <input {...register("city", { required: true })} placeholder="City" />
        {errors.city && <span>City is required</span>}

        <input {...register("state", { required: true })} placeholder="State" />
        {errors.state && <span>State is required</span>}

        <input {...register("contact", { required: true })} placeholder="Contact" type="text" />
        {errors.contact && <span>Contact is required</span>}

        <input {...register("email_id", { required: true, pattern: /^\S+@\S+$/i })} placeholder="Email" />
        {errors.email_id && <span>Valid email required</span>}

        <input {...register("image", { required: true })} type="file" accept="image/*" />
        {errors.image && <span>Image is required</span>}

        <button type="submit">Add School</button>
      </form>
      <p>{message}</p>

      <style jsx>{`
        .form-container { max-width: 500px; margin: auto; padding: 1rem; }
        input { display: block; margin: 10px 0; width: 100%; padding: 8px; }
        button { padding: 10px 20px; margin-top: 10px; }
        span { color: red; font-size: 0.9rem; }
      `}</style>
    </div>
  );
  

}
