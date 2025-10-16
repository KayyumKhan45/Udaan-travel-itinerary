import React, { useState, useRef, useMemo } from "react";
import { useReactToPrint } from "react-to-print";

const ItineraryBuilder = () => {
  const COLORS = {
    DARK_PURPLE: "#3B386C",
    DARKER_PURPLE: "#1C0E47",
    ACCENT_PURPLE: "#3B82F6",
    ACCENT_BLUE: "#2563EB",
    LIGHT_PURPLE: "#8F82C1",
    BACKGROUND_BLUE: "#E0F2FE",
    GRADIENT_END: "#9333EA",
    INPUT_BG_MAIN: "#202936",
    INPUT_BG_UNIQUE: "#303946",
    INPUT_ACCENT: "#DBEAFE",
    TEXT_LIGHT: "#F3F4F6",
    BORDER_DARK: "#4F46E5",
  };

  const AirplaneIcon =
    "M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V21l3.5-1 3.5 1v-.5l-2-1.5v-4.5l8 2.5z";

  const UdaanLogoWhite = () => (
    <div className="flex items-center space-x-2 text-white">
      <span className="text-3xl font-extrabold tracking-tight leading-none">
        Udaan
      </span>
      <svg
        className="h-6 w-6"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d={AirplaneIcon} />
      </svg>
    </div>
  );

  const UdaanLogo = () => (
    <div
      className="flex items-center space-x-2"
      style={{ color: COLORS.DARK_PURPLE }}
    >
      <span className="text-xl font-bold tracking-tight leading-none">
        Udaan
      </span>
      <svg
        className="h-5 w-5"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d={AirplaneIcon} />
      </svg>
    </div>
  );

  const [data, setData] = useState({
    tripName: "Singapore Itinerary",
    travellerName: "Rahul",
    bookingId: "UD-ITN-425A",
    departureFrom: "Mumbai",
    departureDate: "31/10/2025",
    arrivalDate: "01/11/2025",
    destination: "Singapore",
    travelers: 4,

    accommodation: {
      hotelName: "Super Townhouse Oak Vashi Formerly Blue Diamond",
      city: "Singapore",
      checkIn: "24/02/2024",
      checkOut: "26/02/2024",
      nights: 2,
    },

    days: [
      {
        dayNumber: 1,
        date: "27th November",
        location: "Arrival in Singapore & City Exploration",
        morning: "Arrive in Singapore. Transfer from Airport to Hotel.",
        afternoon:
          "Check into Your Hotel. Visit Marina Bay Sands Sky Park (2-3 Hours).",
        evening:
          "Explore Gardens By The Bay, including Super Tree Grove (3-4 Hours).",
        imageUrl: "https://placehold.co/150x100/F0F0F0/888888?text=City+View",
      },
      {
        dayNumber: 2,
        date: "27th November",
        location: "Singapore City Excursion",
        morning: "Arrive in Singapore. Transfer from Airport to Hotel.",
        afternoon:
          "Check into Your Hotel. Visit Marina Bay Sands Sky Park (2-3 Hours).",
        evening:
          "Explore Gardens By The Bay, including Super Tree Grove (3-4 Hours).",
        imageUrl: "https://placehold.co/150x100/F0F0F0/888888?text=Flyer+View",
      },
      {
        dayNumber: 3,
        date: "27th November",
        location: "Gardens By The Bay + Marina Bay",
        morning: "Arrive in Singapore. Transfer from Airport to Hotel.",
        afternoon:
          "Check into Your Hotel. Visit Marina Bay Sands Sky Park (2-3 Hours).",
        evening:
          "Explore Gardens By The Bay, including Super Tree Grove (3-4 Hours).",
        imageUrl:
          "https://placehold.co/150x100/F0F0F0/888888?text=Gardens+View",
      },
    ],

    paymentPlan: [
      {
        installment: 1,
        label: "Initial Payment",
        amount: 350000,
        dueDate: "Initial Payment",
        editable: true,
      },
      {
        installment: 2,
        label: "Post Visa Approval",
        amount: 400000,
        dueDate: "Post Visa Approval",
        editable: true,
      },
      {
        installment: 3,
        label: "Remaining",
        amount: 0,
        dueDate: "20 Days Before Departure",
        editable: false,
      },
    ],

    baseCostPerTraveller: 100000,
    tcs: "Not Collected",
    inclusions: "All major transport, 5-star hotel stay, Daily breakfast.",
    exclusions: "Visa fees, Personal shopping, Travel insurance.",
  });

  const totalTripCost = useMemo(() => {
    return data.baseCostPerTraveller * data.travelers;
  }, [data.travelers, data.baseCostPerTraveller]);

  const paymentPlanComputed = useMemo(() => {
    const plan = [...data.paymentPlan];

    const paidOrCommitted = plan[0].amount + plan[1].amount;
    const remainingAmount = Math.max(0, totalTripCost - paidOrCommitted);

    if (plan.length > 2) {
      plan[2] = {
        ...plan[2],
        amount: remainingAmount,
        label: "Remaining",
      };
    }

    return { plan, totalAmount: totalTripCost };
  }, [data.paymentPlan, totalTripCost]);

  const setGeneralField = (field, value) => {
    setData((prevData) => {
      let newState = { ...prevData, [field]: value };

      if (field === "destination") {
        newState.accommodation = {
          ...newState.accommodation,
          city: value,
        };
      }

      return newState;
    });
  };

  const setAccommodationField = (field, value) => {
    setData((prevData) => ({
      ...prevData,
      accommodation: {
        ...prevData.accommodation,
        [field]: value,
      },
    }));
  };

  const addDay = () => {
    const newDay = {
      dayNumber: data.days.length + 1,
      date: "",
      location: "",
      morning: "",
      afternoon: "",
      evening: "",
      imageUrl: `https://placehold.co/150x100/F0F0F0/888888?text=Day+${
        data.days.length + 1
      }`,
    };
    setData((prevData) => ({
      ...prevData,
      days: [...prevData.days, newDay],
    }));
  };

  const removeDay = (dayIndex) => {
    setData((prevData) => ({
      ...prevData,
      days: prevData.days
        .filter((_, index) => index !== dayIndex)
        .map((day, index) => ({
          ...day,
          dayNumber: index + 1,
        })),
    }));
  };

  const setDayField = (dayIndex, field, value) => {
    const updatedDays = data.days.map((day, index) => {
      if (index === dayIndex) {
        return { ...day, [field]: value };
      }
      return day;
    });

    setData((prevData) => ({
      ...prevData,
      days: updatedDays,
    }));
  };

  const setInstallmentField = (index, field, value) => {
    if (!data.paymentPlan[index].editable) return;

    setData((prevData) => {
      const updatedPlan = prevData.paymentPlan.map((item, i) => {
        if (i === index) {
          const finalValue = field === "amount" ? Number(value) : value;
          return { ...item, [field]: finalValue };
        }
        return item;
      });
      return { ...prevData, paymentPlan: updatedPlan };
    });
  };

  const componentRef = useRef();

  const handlePrint = () => {
    const printableElement = componentRef.current;
    if (!printableElement) return;

    const formElement = document.querySelector(".input-form-container");
    const printButtonElement = document.querySelector(
      ".print-button-container"
    );

    if (formElement) formElement.style.display = "none";
    if (printButtonElement) printButtonElement.style.display = "none";

    window.print();

    setTimeout(() => {
      if (formElement) formElement.style.display = "block";
      if (printButtonElement) printButtonElement.style.display = "flex";
    }, 500);
  };

  const formatRupees = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;

  return (
    <div
      className="min-h-screen p-4 lg:p-8 app-background"
      style={{ backgroundColor: COLORS.INPUT_BG_MAIN }}
    >
      {/* Input Form Section */}
      <div
        className="max-w-4xl mx-auto shadow-xl p-6 rounded-lg border-2 input-form-container"
        style={{
          backgroundColor: COLORS.INPUT_BG_MAIN,
          borderColor: COLORS.BORDER_DARK,
        }}
      >
        <h1
          className="text-4xl font-extrabold mb-8 border-b-4 border-vigovia-accent pb-2 flex items-center"
          style={{ color: COLORS.TEXT_LIGHT }}
        >
          <span>Udaan Itinerary Builder</span>
          {/* NEW: Airplane Icon positioned adjacently */}
          <svg
            className="h-8 w-8 ml-3"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d={AirplaneIcon} />
          </svg>
        </h1>

        {/* Trip Info */}
        <div
          className="mb-8 p-6 rounded-xl border border-gray-600 trip-info-card"
          style={{
            backgroundColor: COLORS.INPUT_BG_UNIQUE,
            color: COLORS.TEXT_LIGHT,
          }}
        >
          <h2
            className="text-2xl font-bold mb-4"
            style={{ color: COLORS.TEXT_LIGHT }}
          >
            Trip Info
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block text-sm font-bold">Traveller Name</label>
            <input
              type="text"
              className="shadow border rounded w-full py-2 px-3 text-gray-700"
              value={data.travellerName}
              onChange={(e) =>
                setData({ ...data, travellerName: e.target.value })
              }
              placeholder="Traveller Name"
            />
            <label className="block text-sm font-bold">Trip Name</label>
            <input
              type="text"
              className="shadow border rounded w-full py-2 px-3 text-gray-700"
              value={data.tripName}
              onChange={(e) => setData({ ...data, tripName: e.target.value })}
              placeholder="Trip Name"
            />
            <label className="block text-sm font-bold">Departure From</label>
            <input
              type="text"
              className="shadow border rounded w-full py-2 px-3 text-gray-700"
              value={data.departureFrom}
              onChange={(e) =>
                setData({ ...data, departureFrom: e.target.value })
              }
              placeholder="Departure City"
            />

            <label className="block text-sm font-bold">Destination</label>
            <input
              type="text"
              className="shadow border rounded w-full py-2 px-3 text-gray-700"
              value={data.destination}
              onChange={(e) => setGeneralField("destination", e.target.value)}
              placeholder="Destination City"
            />

            <label className="block text-sm font-bold">No. of Travellers</label>
            <input
              type="number"
              className="shadow border rounded w-full py-2 px-3 text-gray-700"
              value={data.travelers}
              onChange={(e) =>
                setGeneralField("travelers", Number(e.target.value))
              }
              placeholder="e.g., 4"
              min="1"
            />

            <label className="block text-sm font-bold">Check In Date</label>
            <input
              type="text"
              className="shadow border rounded w-full py-2 px-3 text-gray-700"
              value={data.accommodation.checkIn}
              onChange={(e) => setAccommodationField("checkIn", e.target.value)}
              placeholder="e.g., 24/02/2024"
            />
            <label className="block text-sm font-bold">Check Out Date</label>
            <input
              type="text"
              className="shadow border rounded w-full py-2 px-3 text-gray-700"
              value={data.accommodation.checkOut}
              onChange={(e) =>
                setAccommodationField("checkOut", e.target.value)
              }
              placeholder="e.g., 26/02/2024"
            />
          </div>
        </div>

        {/* Daily Itinerary Editor */}
        <h3
          className="text-2xl font-bold mt-8 mb-4 border-b-2 pb-2"
          style={{ color: COLORS.TEXT_LIGHT }}
        >
          Daily Itinerary Editor
        </h3>
        <button
          onClick={addDay}
          className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition duration-150 shadow-md mb-6"
        >
          + Add Day
        </button>

        {data.days.map((day, index) => (
          <div
            key={index}
            className="border border-indigo-500 p-4 mb-4 rounded-lg shadow-sm day-card"
            style={{
              backgroundColor: COLORS.INPUT_BG_UNIQUE,
              color: COLORS.TEXT_LIGHT,
            }}
          >
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-semibold text-lg text-indigo-400">
                Day {day.dayNumber} ({day.date || "No Date"})
              </h4>
              {data.days.length > 1 && (
                <button
                  onClick={() => removeDay(index)}
                  className="text-red-400 hover:text-red-300 font-bold text-sm"
                >
                  Remove
                </button>
              )}
            </div>

            <label className="block text-sm font-bold mt-2">Date</label>
            <input
              type="text"
              className="shadow border border-indigo-600 rounded w-full py-1 px-2 mb-2 text-gray-700 text-sm"
              value={day.date}
              onChange={(e) => setDayField(index, "date", e.target.value)}
              placeholder="e.g., 27th November"
            />
            <label className="block text-sm font-bold mt-2">
              Location/Title
            </label>
            <input
              type="text"
              className="shadow border border-indigo-600 rounded w-full py-1 px-2 mb-2 text-gray-700 text-sm"
              value={day.location}
              onChange={(e) => setDayField(index, "location", e.target.value)}
              placeholder="e.g., Arrival in Singapore"
            />
            <label className="block text-sm font-bold mt-2">
              Image Placeholder URL
            </label>
            <input
              type="text"
              className="shadow border border-indigo-600 rounded w-full py-1 px-2 mb-2 text-gray-700 text-sm"
              value={day.imageUrl}
              onChange={(e) => setDayField(index, "imageUrl", e.target.value)}
              placeholder="e.g., https://placehold.co/150x100"
            />
            {["morning", "afternoon", "evening"].map((time) => (
              <React.Fragment key={time}>
                <label className="block text-sm font-bold mt-2 capitalize">
                  {time} Activity
                </label>
                <textarea
                  rows="2"
                  className="shadow border border-indigo-600 rounded w-full py-1 px-2 mb-2 text-gray-700 text-sm"
                  value={day[time]}
                  onChange={(e) => setDayField(index, time, e.target.value)}
                  placeholder={`Details for ${time} slot`}
                ></textarea>
              </React.Fragment>
            ))}
          </div>
        ))}

        {/* Payment Plan Editor */}
        <h3
          className="text-2xl font-bold mt-8 mb-4 border-b-2 pb-2"
          style={{ color: COLORS.TEXT_LIGHT }}
        >
          Payment Plan Editor (Total Trip Cost:{" "}
          {formatRupees(paymentPlanComputed.totalAmount)})
        </h3>
        <p className="text-sm italic mb-4 text-red-300">
          *The total trip cost is fixed at{" "}
          {formatRupees(data.baseCostPerTraveller)} per traveler. The
          'Remaining' payment is calculated automatically.
        </p>

        {paymentPlanComputed.plan.map((item, index) => (
          <div
            key={index}
            className="border border-blue-500 p-4 mb-4 rounded-lg shadow-sm payment-card"
            style={{
              backgroundColor: COLORS.INPUT_BG_UNIQUE,
              color: COLORS.TEXT_LIGHT,
            }}
          >
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-semibold text-lg text-blue-400">
                Installment {item.installment}
                {item.editable ? "" : " (Auto-Calculated)"}
              </h4>
              {item.editable && data.paymentPlan.length > 3 && (
                <button
                  onClick={() => removeInstallment(index)}
                  className="text-red-400 hover:text-red-300 font-bold text-sm"
                >
                  Remove
                </button>
              )}
            </div>

            <div className="flex gap-4">
              <div className="w-1/3">
                <label className="block text-sm font-bold mt-2">Label</label>
                <input
                  type="text"
                  className="shadow border border-blue-600 rounded w-full py-1 px-2 mb-2 text-gray-700 text-sm"
                  value={item.label}
                  onChange={(e) =>
                    setInstallmentField(index, "label", e.target.value)
                  }
                  placeholder="e.g., Initial Payment"
                  disabled={!item.editable}
                />
              </div>

              <div className="w-1/3">
                <label className="block text-sm font-bold mt-2">
                  Amount (₹)
                </label>
                <input
                  type="number"
                  className="shadow border border-blue-600 rounded w-full py-1 px-2 mb-2 text-gray-700 text-sm"
                  value={item.amount}
                  onChange={(e) =>
                    setInstallmentField(index, "amount", e.target.value)
                  }
                  placeholder="e.g., 350000"
                  disabled={!item.editable}
                />
              </div>
              <div className="w-1/3">
                <label className="block text-sm font-bold mt-2">
                  Due Date/Condition
                </label>
                <input
                  type="text"
                  className="shadow border border-blue-600 rounded w-full py-1 px-2 mb-2 text-gray-700 text-sm"
                  value={item.dueDate}
                  onChange={(e) =>
                    setInstallmentField(index, "dueDate", e.target.value)
                  }
                  placeholder="e.g., Post Visa Approval"
                  disabled={!item.editable}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto flex justify-center py-6 print-button-container">
        <button
          onClick={handlePrint}
          className="bg-[#3B386C] text-white font-bold py-4 px-12 rounded-lg shadow-2xl transition duration-150 transform hover:scale-105 text-lg"
        >
          Get Itinerary (Generate PDF)
        </button>
      </div>

      <div className="max-w-4xl mx-auto">
        <div
          ref={componentRef}
          className="bg-white w-full mx-auto print:shadow-none print:p-0 print-w-full print-page"
        >
          <div
            className="pt-10 px-8 pb-16 page-header"
            style={{
              background: `linear-gradient(to right, ${COLORS.ACCENT_BLUE}, ${COLORS.GRADIENT_END})`,
            }}
          >
            <UdaanLogoWhite />

            <div className="bg-white p-6 rounded-xl shadow-lg mt-8 text-center header-info-card">
              <h2 className="text-4xl font-extrabold text-gray-800">
                Hi, {data.travellerName}!
              </h2>
              <h3 className="text-3xl font-bold text-gray-600 my-2">
                {data.tripName}
              </h3>
              <p className="text-lg font-semibold text-gray-500 mb-6">
                {data.days.length} Days {data.days.length - 1} Nights
              </p>
              <div className="grid grid-cols-5 gap-4 text-center text-sm font-semibold pt-4 border-t border-gray-200 trip-summary-table">
                <div>
                  <p className="text-gray-700">Departure From :</p>
                  <p>{data.departureFrom}</p>
                </div>
                <div>
                  <p className="text-gray-700">Departure :</p>
                  <p>{data.departureDate}</p>
                </div>
                <div>
                  <p className="text-gray-700">Arrival :</p>
                  <p>{data.arrivalDate}</p>
                </div>
                <div>
                  <p className="text-gray-700">Destination :</p>
                  <p>{data.destination}</p>
                </div>
                <div>
                  <p className="text-gray-700">No. of Travellers :</p>
                  <p>{data.travelers}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="py-8 px-8 daily-itinerary-preview">
            {data.days.map((day, index) => (
              <div key={index} className="flex mb-8 relative day-entry">
                <div className="w-1/4 flex flex-col items-center pr-4 relative day-info-column">
                  <div
                    className="w-full h-8 flex items-center justify-center text-white font-bold text-xl absolute -left-0 top-1/4 transform -translate-y-1/2 rounded-r-xl pr-6 day-label-bar"
                    style={{
                      backgroundColor: COLORS.DARKER_PURPLE,
                      transform: "rotate(-90deg) translate(25%, 0)",
                      transformOrigin: "top left",
                      minWidth: "100px",
                      maxWidth: "100px",
                      left: "-50px",
                      top: "70px",
                      height: "35px",
                    }}
                  >
                    Day {day.dayNumber}
                  </div>

                  <div className="w-full text-center mt-6 day-details-container">
                    <img
                      src={day.imageUrl}
                      alt={`Day ${day.dayNumber} Location`}
                      className="w-full h-24 object-cover my-2 rounded-lg shadow-md day-image"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          "https://placehold.co/150x100/F0F0F0/888888?text=Day+Image";
                      }}
                    />

                    <p
                      className="font-semibold text-sm pt-1 day-date"
                      style={{ color: COLORS.DARK_PURPLE }}
                    >
                      {day.date || "Date TBD"}
                    </p>
                    <p className="text-xs text-gray-600 day-location">
                      {day.location || "Location TBD"}
                    </p>
                  </div>
                </div>

                <div className="w-[30px] flex justify-center pt-2 relative timeline-connector">
                  <div
                    className="absolute top-0 bottom-0 w-0.5 timeline-line"
                    style={{ backgroundColor: COLORS.LIGHT_PURPLE }}
                  ></div>

                  <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-4 h-full flex flex-col justify-between items-center z-10 timeline-dots">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-3 h-3 rounded-full border-2 bg-white timeline-dot"
                        style={{ borderColor: COLORS.LIGHT_PURPLE }}
                      ></div>
                    ))}
                  </div>
                </div>

                <div className="w-3/4 pl-4 flex flex-col pt-2 activity-column">
                  <div className="w-full h-[180px] flex flex-col justify-between text-sm leading-relaxed pt-2 pb-4 activity-list">
                    <div className="pt-1 pb-1 activity-item">
                      <span
                        className="font-semibold activity-time"
                        style={{ color: COLORS.DARK_PURPLE }}
                      >
                        Morning:
                      </span>{" "}
                      {day.morning || "No activity scheduled."}
                    </div>
                    <div className="pt-1 pb-1 activity-item">
                      <span
                        className="font-semibold activity-time"
                        style={{ color: COLORS.DARK_PURPLE }}
                      >
                        Afternoon:
                      </span>{" "}
                      {day.afternoon || "No activity scheduled."}
                    </div>
                    <div className="pt-1 pb-1 activity-item">
                      <span
                        className="font-semibold activity-time"
                        style={{ color: COLORS.DARK_PURPLE }}
                      >
                        Evening:
                      </span>{" "}
                      {day.evening || "No activity scheduled."}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h3
            className="text-2xl font-bold px-8 mt-8 pb-2 section-title"
            style={{ color: COLORS.DARK_PURPLE }}
          >
            Hotel Bookings
          </h3>

          <table className="min-w-full rounded-lg overflow-hidden border-separate border-spacing-0 content-table">
            <thead>
              <tr
                className="text-white text-xs uppercase table-header"
                style={{ backgroundColor: COLORS.DARK_PURPLE }}
              >
                <th className="p-3 text-left">City</th>
                <th className="p-3 text-left">Check In</th>
                <th className="p-3 text-left">Check Out</th>
                <th className="p-3 text-left">Nights</th>
                <th className="p-3 text-left">Hotel Name</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: data.travelers }).map((_, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-200 text-sm hover:bg-gray-50 table-row"
                >
                  <td className="p-3 text-gray-700">{data.destination}</td>
                  <td className="p-3 text-gray-700">
                    {data.accommodation.checkIn}
                  </td>
                  <td className="p-3 text-gray-700">
                    {data.accommodation.checkOut}
                  </td>
                  <td className="p-3 text-gray-700">
                    {data.accommodation.nights}
                  </td>
                  <td className="p-3 text-gray-700 font-semibold">
                    {data.accommodation.hotelName}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-600 px-8 pt-4 table-note">
            1. All Hotels Are Tentative And Can Be Replaced With Similar.
          </p>

          <h3
            className="text-2xl font-bold px-8 mt-10 pb-2 section-title"
            style={{ color: COLORS.DARK_PURPLE }}
          >
            Payment Plan
          </h3>

          <div className="px-8 mb-6 payment-summary">
            <div
              className="flex justify-between items-center p-3 rounded-lg total-amount-bar"
              style={{ backgroundColor: COLORS.BACKGROUND_BLUE }}
            >
              <span
                className="font-bold text-sm"
                style={{ color: COLORS.DARK_PURPLE }}
              >
                Total Amount
              </span>
              <span
                className="font-extrabold text-lg"
                style={{ color: COLORS.DARK_PURPLE }}
              >
                {formatRupees(paymentPlanComputed.totalAmount)} For{" "}
                {data.travelers} Pax (Inclusive of GST)
              </span>
            </div>
            <div
              className="flex justify-between items-center p-3 mt-2 rounded-lg tcs-bar"
              style={{ backgroundColor: COLORS.BACKGROUND_BLUE }}
            >
              <span
                className="font-bold text-sm"
                style={{ color: COLORS.DARK_PURPLE }}
              >
                TCS
              </span>
              <span
                className="font-semibold text-md"
                style={{ color: COLORS.DARK_PURPLE }}
              >
                {data.tcs}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 px-8 installment-grid">
            {paymentPlanComputed.plan.map((item, index) => (
              <div
                key={index}
                className="p-4 rounded-lg shadow-sm installment-card"
                style={{ border: `1px solid ${COLORS.LIGHT_PURPLE}` }}
              >
                <p
                  className="font-semibold text-sm installment-label"
                  style={{ color: COLORS.DARK_PURPLE }}
                >
                  {item.label}
                </p>
                <p
                  className="font-bold text-xl my-1 installment-amount"
                  style={{ color: COLORS.DARK_PURPLE }}
                >
                  {formatRupees(item.amount)}
                </p>
                <p className="text-xs text-gray-600 installment-due-date">
                  {item.dueDate}
                </p>
              </div>
            ))}
          </div>

          <h3
            className="text-2xl font-bold px-8 mt-10 pb-2 section-title"
            style={{ color: COLORS.DARK_PURPLE }}
          >
            Inclusion Summary
          </h3>

          <div className="mx-8 inclusion-table-wrapper">
            <table className="min-w-full rounded-lg overflow-hidden border-separate border-spacing-0 content-table">
              <thead>
                <tr
                  className="text-white text-xs uppercase table-header"
                  style={{ backgroundColor: COLORS.DARK_PURPLE }}
                >
                  <th className="p-3 text-left w-1/5">Category</th>
                  <th className="p-3 text-left w-1/12">Count</th>
                  <th className="p-3 text-left w-2/4">Details</th>
                  <th className="p-3 text-left w-1/4">Status / Comments</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    c: "Flight",
                    d: "All Flights Mentioned",
                    s: "Awaiting Confirmation",
                  },
                  {
                    c: "Hotel",
                    d: "Novotel (Gold Coast), Holiday Inn (Melbourne)",
                    s: "Included",
                  },
                ].map((item, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-200 text-sm hover:bg-gray-50 table-row"
                  >
                    <td className="p-3 text-gray-700">{item.c}</td>
                    <td className="p-3 text-gray-700">{data.travelers}</td>
                    <td className="p-3 text-gray-700">{item.d}</td>
                    <td className="p-3 text-gray-700">{item.s}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 pt-4 border-t border-gray-200 px-8 app-footer">
            <div className="flex justify-between items-end footer-content">
              <div className="text-xs text-gray-600 space-y-1 footer-left">
                <p className="font-bold">Udaan Tech Pvt. Ltd</p>
                <p>Registered Office: Hd-109 Cinnabar Hills,</p>
                <p>Links Business Park, Karnataka, India.</p>
              </div>

              <div className="text-xs text-gray-600 text-center space-y-1 footer-center">
                <p>Phone: +91-9876543210</p>
                <p>Email ID: support@udaan.co</p>
                <p>CIN: UXXXXXXKA2025PTCXXXXXX</p>
              </div>

              <div className="text-right footer-right">
                <UdaanLogo />
                <p
                  className="text-xs font-semibold"
                  style={{ color: COLORS.DARK_PURPLE }}
                >
                  PLAN.PACK.GO
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItineraryBuilder;
