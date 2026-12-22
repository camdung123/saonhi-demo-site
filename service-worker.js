
self.addEventListener("push", function (event) {
  let data = {
    title: "SaoNhi - Có bình chọn mới",
    body: "Vừa có một bình chọn mới được ghi nhận!"
  };

  if (event.data) {
    try {
      data = { ...data, ...event.data.json() };
    } catch (error) {}
  }

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      image: "/saonhi-demo-site/assets/notifications/icon.png",
      icon: "/saonhi-demo-site/assets/notifications/icon.png",
badge: "/saonhi-demo-site/assets/notifications/icon.png",
      data: {
        url: "/saonhi-demo-site/notifications.html"
      }
    })
  );
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();

  event.waitUntil(
    clients.openWindow(
      event.notification.data.url
    )
  );
});