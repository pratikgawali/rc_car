const BASE_URL = "http://192.168.1.2:8000";

const call = (path: string) => {
  fetch(`${BASE_URL}${path}`, { method: "POST" }).catch(() => {});
};

export const onForward = () => call("/move/forward");
export const onBackward = () => call("/move/backward");
export const onLeft = () => call("/move/left");
export const onRight = () => call("/move/right");
export const onStop = () => call("/move/stop");