@Composable fun OrderRow(order: Order) {
  Surface(color = MaterialTheme.colorScheme.surface, shape = RoundedCornerShape(8.dp)) {
    Text(order.name, style = MaterialTheme.typography.titleMedium, color = Color(0xFF226766))
    Text(order.note, fontSize = 16.sp, lineHeight = 23.sp, fontFamily = FontFamily(Font(R.font.work_sans)))
    Box(Modifier.size(10.dp).clip(RoundedCornerShape(5.dp)).background(Color(0x33000000)))
  }
}
