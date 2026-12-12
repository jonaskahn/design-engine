@Composable
fun Row() {
  Box(Modifier.drawBehind {
    drawLine(Color.Gray, Offset(0f, size.height), Offset(size.width, size.height))
  })
  Box(Modifier.blur(24.dp).border(1.dp, Color.White.copy(alpha = 0.3f)))
}
