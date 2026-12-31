fun ride(builder: NotificationCompat.Builder, minutes: Int) = builder
    .setOngoing(true)
    .setRequestPromotedOngoing(true)
    .setShortCriticalText("$minutes min")
    .setStyle(NotificationCompat.ProgressStyle())
    .build()

// an ordinary notification may have its own view
fun recap(builder: NotificationCompat.Builder, card: RemoteViews) = builder.setContent(card).build()
