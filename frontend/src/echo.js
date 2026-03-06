import Echo from "laravel-echo";
import Pusher from "pusher-js";

window.Pusher = Pusher;

// Disable WebSocket for now since Pusher is not configured
const echo = new Echo({
    broadcaster: "null",
});

export default echo;