import { useSelector } from "react-redux";
import { useRef, useState, useEffect } from "react";
import {
  updateUserStart,
  updateUserSuccess,
  updateUserFailure,
  deleteUserFailure,
  deleteUserStart,
  deleteUserSuccess,
  signOutUserStart,
} from "../redux/user/userSlice";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
export default function Profile() {
  const fileRef = useRef(null);
  const { currentUser, loading, error } = useSelector((state) => state.user);
  const [file, setFile] = useState(undefined);
  const [filePerc, setFilePerc] = useState(0);
  const [fileUploadError, setFileUploadError] = useState(false);
  const [formData, setFormData] = useState({});
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [showListingsError, setShowListingsError] = useState(false);
  const [userListings, setUserListings] = useState([]);
  const [landlordAppointments, setLandlordAppointments] = useState([]);
  const [appointmentLoading, setAppointmentLoading] = useState(false);
  const [appointmentError, setAppointmentError] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    if (file) {
      handleFileUpload(file);
    }
  }, [file]);

  const handleFileUpload = async (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setFileUploadError(true);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setFileUploadError(true);
      return;
    }

    setFileUploadError(false);
    setFilePerc(1);

    try {
      const formDataToUpload = new FormData();
      formDataToUpload.append("images", file);

      const res = await fetch("/api/listing/upload", {
        method: "POST",
        body: formDataToUpload,
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        throw new Error(data.message || "Image upload failed");
      }

      setFormData((prev) => ({
        ...prev,
        avatar: data.imageUrls[0],
      }));

      setFilePerc(100);
    } catch (error) {
      console.error("Cloudinary Avatar Upload Error:", error);
      setFileUploadError(true);
      setFilePerc(0);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      dispatch(updateUserStart());
      const res = await fetch(`/api/user/update/${currentUser._id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success === false) {
        dispatch(updateUserFailure(data.message));
        return;
      }

      dispatch(updateUserSuccess(data));
      setUpdateSuccess(true);
    } catch (error) {
      dispatch(updateUserFailure(error.message));
    }
  };

  const handleDeleteUser = async () => {
    try {
      dispatch(deleteUserStart());
      const res = await fetch(`/api/user/delete/${currentUser._id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success === false) {
        dispatch(deleteUserFailure(data.message));
        return;
      }
      dispatch(deleteUserSuccess(data));
    } catch (error) {
      dispatch(deleteUserFailure(error.message));
    }
  };

  const handleSignOut = async () => {
    try {
      dispatch(signOutUserStart());
      const res = await fetch("/api/auth/signout");
      const data = await res.json();
      if (data.success === false) {
        dispatch(deleteUserFailure(data.message));
        return;
      }
      dispatch(deleteUserSuccess(data));
    } catch (error) {
      dispatch(deleteUserFailure(data.message));
    }
  };

  const handleShowListings = async () => {
    try {
      setShowListingsError(false);
      const res = await fetch(`/api/user/listings/${currentUser._id}`);
      const data = await res.json();
      if (data.success === false) {
        setShowListingsError(true);
        return;
      }

      setUserListings(data);
    } catch (error) {
      setShowListingsError(true);
    }
  };

  const handleShowAppointments = async () => {
    try {
      setAppointmentLoading(true);
      setAppointmentError("");

      const res = await fetch("/api/appointment/landlord-appointments", {
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        setAppointmentError(data.message || "Error fetching appointments");
        return;
      }

      setLandlordAppointments(data.appointments);
    } catch (error) {
      setAppointmentError("Something went wrong!");
    } finally {
      setAppointmentLoading(false);
    }
  };

  const handleAppointmentStatus = async (appointmentId, status) => {
    try {
      const res = await fetch(
        `/api/appointment/update-status/${appointmentId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ status }),
        },
      );

      const data = await res.json();

      if (!res.ok || data.success === false) {
        alert(data.message || "Failed to update appointment");
        return;
      }

      setLandlordAppointments((prev) =>
        prev.map((appointment) =>
          appointment._id === appointmentId
            ? { ...appointment, status }
            : appointment,
        ),
      );
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  const handleListingDelete = async (listingId) => {
    try {
      const res = await fetch(`/api/listing/delete/${listingId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success === false) {
        return;
      }

      setUserListings((prev) =>
        prev.filter((listing) => listing._id !== listingId),
      );
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
    <div className="p-3 max-w-lg mx-auto">
      <h1 className="text-3xl font-semibold text-center my-7">Profile</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          onChange={(e) => setFile(e.target.files[0])}
          type="file"
          ref={fileRef}
          hidden
          accept="image/*"
        />
        <img
          onClick={() => fileRef.current.click()}
          src={formData.avatar || currentUser.avatar}
          alt="profile"
          className="rounded-full h-24 w-24 object-cover cursor-pointer self-center mt-2"
        />
        <p className="text-sm self-center">
          {fileUploadError ? (
            <span className="text-red-700">
              Error uploading image (maximum size is 5 MB)
            </span>
          ) : filePerc > 0 && filePerc < 100 ? (
            <span className="text-slate-700">{`Uploading ${filePerc}%`}</span>
          ) : filePerc === 100 ? (
            <span className="text-green-700">Image successfully uploaded!</span>
          ) : (
            ""
          )}
        </p>
        <input
          type="text"
          placeholder="username"
          defaultValue={currentUser.username}
          id="username"
          className="border p-3 rounded-lg"
          onChange={handleChange}
        />
        <input
          type="email"
          placeholder="email"
          id="email"
          defaultValue={currentUser.email}
          className="border p-3 rounded-lg"
          onChange={handleChange}
        />
        <input
          type="password"
          placeholder="password"
          onChange={handleChange}
          id="password"
          className="border p-3 rounded-lg"
        />
        <button
          disabled={loading}
          className="bg-slate-700 text-white rounded-lg p-3 uppercase hover:opacity-95 disabled:opacity-80"
        >
          {loading ? "Loading..." : "Update"}
        </button>
        <Link
          className="bg-green-700 text-white p-3 rounded-lg uppercase text-center hover:opacity-95"
          to={"/create-listing"}
        >
          Create Listing
        </Link>
      </form>
      <div className="flex justify-between mt-5">
        <span
          onClick={handleDeleteUser}
          className="text-red-700 cursor-pointer"
        >
          Delete account
        </span>
        <span onClick={handleSignOut} className="text-red-700 cursor-pointer">
          Sign out
        </span>
      </div>

      <p className="text-red-700 mt-5">{error ? error : ""}</p>
      <p className="text-green-700 mt-5">
        {updateSuccess ? "User is updated successfully!" : ""}
      </p>
      <button onClick={handleShowListings} className="text-green-700 w-full">
        Show Listings
      </button>
      <p className="text-red-700 mt-5">
        {showListingsError ? "Error showing listings" : ""}
      </p>

      <button
        onClick={handleShowAppointments}
        className="text-blue-700 w-full mt-4"
      >
        Manage Appointments
      </button>

      {appointmentLoading && (
        <p className="text-center mt-4">Loading appointments...</p>
      )}

      {appointmentError && (
        <p className="text-red-700 mt-4">{appointmentError}</p>
      )}

      {landlordAppointments.length > 0 && (
        <div className="flex flex-col gap-4 mt-6">
          <h2 className="text-center text-2xl font-semibold">
            Received Appointments
          </h2>

          {landlordAppointments.map((appointment) => (
            <div
              key={appointment._id}
              className="border rounded-lg p-4 flex flex-col gap-3"
            >
              {appointment.listing && (
                <>
                  <img
                    src={appointment.listing.imageUrls?.[0]}
                    alt={appointment.listing.name}
                    className="w-full h-40 object-cover rounded-lg"
                  />

                  <h3 className="font-semibold text-lg">
                    {appointment.listing.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {appointment.listing.address}
                  </p>
                </>
              )}

              <p>
                <strong>Appointment Date:</strong>{" "}
                {new Date(appointment.appointmentDate).toLocaleDateString(
                  "en-IN",
                  {
                    timeZone: "UTC",
                  },
                )}
              </p>

              <p>
                <strong>Time:</strong> {appointment.appointmentTime}
              </p>

              <p>
                <strong>Customer:</strong>{" "}
                {appointment.customer?.username || "Unknown Customer"}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span className="capitalize font-semibold">
                  {appointment.status}
                </span>
              </p>

              {appointment.status === "pending" && (
                <div className="flex gap-3">
                  <button
                    onClick={() =>
                      handleAppointmentStatus(appointment._id, "confirmed")
                    }
                    className="bg-green-700 text-white rounded-lg p-2 flex-1"
                  >
                    Confirm
                  </button>

                  <button
                    onClick={() =>
                      handleAppointmentStatus(appointment._id, "cancelled")
                    }
                    className="bg-red-700 text-white rounded-lg p-2 flex-1"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {!appointmentLoading &&
        !appointmentError &&
        landlordAppointments.length === 0 && (
          <p className="text-center text-gray-500 mt-4">
            No appointments found. Click Manage Appointments to check.
          </p>
        )}

      {userListings && userListings.length > 0 && (
        <div className="flex flex-col gap-4">
          <h1 className="text-center mt-7 text-2xl font-semibold">
            Your Listings
          </h1>
          {userListings.map((listing) => (
            <div
              key={listing._id}
              className="border rounded-lg p-3 flex justify-between items-center gap-4"
            >
              <Link to={`/listing/${listing._id}`}>
                <img
                  src={listing.imageUrls[0]}
                  alt="listing cover"
                  className="h-16 w-16 object-contain"
                />
              </Link>
              <Link
                className="text-slate-700 font-semibold  hover:underline truncate flex-1"
                to={`/listing/${listing._id}`}
              >
                <p>{listing.name}</p>
              </Link>

              <div className="flex flex-col item-center">
                <button
                  onClick={() => handleListingDelete(listing._id)}
                  className="text-red-700 uppercase"
                >
                  Delete
                </button>
                <Link to={`/update-listing/${listing._id}`}>
                  <button className="text-green-700 uppercase">Edit</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
