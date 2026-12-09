import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await fetch("/api/appointment/my-appointments", {
          credentials: "include",
        });

        const data = await res.json();

        if (data.success) {
          setAppointments(data.appointments);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  const handleCancel = async (appointmentId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?",
    );

    if (!confirmCancel) return;

    try {
      const res = await fetch(`/api/appointment/cancel/${appointmentId}`, {
        method: "PATCH",
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed to cancel appointment");
        return;
      }

      setAppointments((prev) =>
        prev.map((appointment) =>
          appointment._id === appointmentId
            ? { ...appointment, status: "cancelled" }
            : appointment,
        ),
      );
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  return (
    <main className="max-w-6xl mx-auto p-3 my-7">
      <h1 className="text-3xl font-semibold text-center my-7">
        My Appointments
      </h1>

      {loading && <p className="text-center">Loading...</p>}

      {!loading && appointments.length === 0 && (
        <p className="text-center text-gray-500">
          You have no appointments yet.
        </p>
      )}

      <div className="flex flex-col gap-5">
        {appointments.map((appointment) => (
          <div
            key={appointment._id}
            className="border rounded-lg p-4 flex flex-col sm:flex-row gap-5 shadow-sm"
          >
            {appointment.listing && (
              <>
                <img
                  src={appointment.listing.imageUrls?.[0]}
                  alt={appointment.listing.name}
                  className="w-full sm:w-56 h-48 object-cover rounded-lg"
                />

                <div className="flex-1 flex flex-col gap-2">
                  <h2 className="text-xl font-semibold">
                    {appointment.listing.name}
                  </h2>

                  <p className="text-gray-500 text-sm">
                    {appointment.listing.address}
                  </p>

                  <p className="font-semibold">
                    ₹
                    {(appointment.listing.offer
                      ? appointment.listing.discountPrice
                      : appointment.listing.regularPrice
                    ).toLocaleString("en-IN")}
                    {appointment.listing.type === "rent" && " / month"}
                  </p>

                  <p>
                    <span className="font-semibold">Visit Date:</span>{" "}
                    {new Date(appointment.appointmentDate).toLocaleDateString(
                      "en-IN",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                        timeZone: "UTC",
                      },
                    )}
                  </p>

                  <p>
                    <span className="font-semibold">Visit Time:</span>{" "}
                    {new Date(
                      `2000-01-01T${appointment.appointmentTime}:00`,
                    ).toLocaleTimeString("en-IN", {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </p>

                  <p>
                    <span className="font-semibold">Status:</span>{" "}
                    <span className="capitalize text-blue-700 font-semibold">
                      {appointment.status}
                    </span>
                  </p>

                  <div className="flex gap-4 mt-2">
                    <Link
                      to={`/listing/${appointment.listingRef}`}
                      className="text-blue-700 hover:underline"
                    >
                      View Property
                    </Link>

                    {appointment.status === "pending" && (
                      <button
                        onClick={() => handleCancel(appointment._id)}
                        className="text-red-700 hover:underline"
                      >
                        Cancel Appointment
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}

            {!appointment.listing && (
              <p className="text-gray-500">
                This property is no longer available.
              </p>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
