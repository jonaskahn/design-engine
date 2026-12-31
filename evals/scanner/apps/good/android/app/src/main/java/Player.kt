fun full(on: Boolean) {
    // a video turns with the person's hand, and gives the rotation back
    requestedOrientation = if (on) ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE else ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED
}
