fun ride(builder: NotificationCompat.Builder, card: RemoteViews) = builder
    .setOngoing(true)
    .setRequestPromotedOngoing(true)
    .setCustomContentView(card)
    .build()
