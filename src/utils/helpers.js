export const getSource = (link) => {
  try { return new URL(link).hostname.replace("www.", "").split('.')[0].toUpperCase(); } 
  catch { return "NEWS"; }
};

export const timeAgo = (dateString) => {
  const date = new Date(dateString);
  if(isNaN(date.getTime())) return "Recent";
  const seconds = Math.floor((new Date() - date) / 1000);
  let interval = seconds / 3600;
  if (interval > 24) return Math.floor(interval/24) + "d ago";
  if (interval > 1) return Math.floor(interval) + "h ago";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + "m ago";
  return "Just now";
};