import { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";

const playlistSchema = Yup.object().shape({
  name: Yup.string().required("Playlist name is required"),
  description: Yup.string(),
  genre: Yup.string().required("Genre selection is required"),
});

export default function PlaylistForm() {
  const [playlist, setPlaylist] = useState(null);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-gray-50 rounded">
      <h2 className="text-xl font-bold mb-4">Create Spotify Playlist</h2>
      <Formik
        initialValues={{ name: "", description: "", genre: "" }}
        validationSchema={playlistSchema}
        onSubmit={(values, { resetForm }) => {
          setPlaylist(values);
          resetForm();
        }}
      >
        {({ values, errors, touched, handleChange, handleBlur }) => (
          <Form className="space-y-4">
            <div>
              <label className="block text-sm">Playlist Name</label>
              <input
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className="w-full border p-2 rounded"
              />
              {errors.name && touched.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm">Description</label>
              <textarea
                name="description"
                value={values.description}
                onChange={handleChange}
                onBlur={handleBlur}
                className="w-full border p-2 rounded"
                rows="3"
              />
            </div>

            <div>
              <label className="block text-sm">Genre</label>
              <select
                name="genre"
                value={values.genre}
                onChange={handleChange}
                onBlur={handleBlur}
                className="w-full border p-2 rounded bg-white"
              >
                <option value="">Select a genre</option>
                <option value="pop">Pop</option>
                <option value="rock">Rock</option>
                <option value="hiphop">Hip Hop</option>
                <option value="jazz">Jazz</option>
              </select>
              {errors.genre && touched.genre && <p className="text-red-500 text-xs mt-1">{errors.genre}</p>}
            </div>

            <button type="submit" className="w-full bg-green-600 text-white p-2 rounded font-semibold">
              Create Playlist
            </button>
          </Form>
        )}
      </Formik>

      {playlist && (
        <div className="mt-6 p-4 bg-white border rounded">
          <h3 className="font-bold mb-2">Playlist Created:</h3>
          <p><strong>Name:</strong> {playlist.name}</p>
          <p><strong>Description:</strong> {playlist.description || "N/A"}</p>
          <p><strong>Genre:</strong> {playlist.genre}</p>
        </div>
      )}
    </div>
  );
}
