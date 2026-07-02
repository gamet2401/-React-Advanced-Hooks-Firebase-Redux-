import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const PlaylistForm = () => {
  const initialValues = { name: "", description: "", genre: "" };

  const validationSchema = Yup.object({
    name: Yup.string().required("Playlist name is required"),
    description: Yup.string(),
    genre: Yup.string().required("Genre is required"),
  });

  const handleSubmit = (values) => {
    console.log("Playlist data:", values);
    alert(`Playlist Created: ${values.name} (${values.genre})`);
  };

  return (
    <div>
      <h2>Create Playlist</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ touched }) => (
          <Form>
            <div>
              <label>Playlist Name: </label>
              <Field type="text" name="name" />
              {touched.name && <ErrorMessage name="name" component="div" />}
            </div>
            <div>
              <label>Description: </label>
              <Field type="text" name="description" />
            </div>
            <div>
              <label>Genre: </label>
              <Field as="select" name="genre">
                <option value="">Select Genre</option>
                <option value="Pop">Pop</option>
                <option value="Rock">Rock</option>
                <option value="Hip-Hop">Hip-Hop</option>
                <option value="Classical">Classical</option>
              </Field>
              {touched.genre && <ErrorMessage name="genre" component="div" />}
            </div>
            <button type="submit">Create Playlist</button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default PlaylistForm;
