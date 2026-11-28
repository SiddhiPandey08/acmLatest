import { useParams, Link, useNavigate } from "react-router-dom";
import { eventsData } from "../data/eventsData";
import { EventFileContent } from "../components/events/EventFileModal";

export default function EventDetails() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const eventIndex = eventsData.findIndex((e, index) => {
    const currentId = String(e.id ?? e.slug ?? index + 1);
    return currentId === String(eventId);
  });

  const event = eventIndex >= 0 ? eventsData[eventIndex] : null;

  if (!event) {
    return (
      <div className="min-h-[75vh] bg-[#000000] text-white flex flex-col items-center justify-center px-6 text-center space-y-5">
        <span className="font-mono text-xs text-white/50 uppercase tracking-[0.2em]">
          404 // FILE NOT FOUND
        </span>
        <h2 className="font-sans text-3xl sm:text-4xl font-black uppercase tracking-tight">
          Event file does not exist.
        </h2>
        <Link
          to="/events"
          className="font-mono text-xs uppercase tracking-[0.2em] bg-[#ff6a00] text-black font-bold px-5 py-2.5 rounded-lg hover:bg-white transition-colors"
        >
          ← Back to Events
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000000] text-white py-10 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto mb-6 flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em]">
        <button
          type="button"
          onClick={() => navigate("/events")}
          className="text-white/75 hover:text-[#ff6a00] transition-colors cursor-pointer"
        >
          ← Back to Event Folders
        </button>
        <span className="text-white/45">FILE REF // #{eventId}</span>
      </div>

      <EventFileContent event={event} />
    </div>
  );
}
