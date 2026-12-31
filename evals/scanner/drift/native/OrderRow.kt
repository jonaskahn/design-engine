@Composable fun OrderRow(order: Order) {
  Text(
    order.name,
    fontSize = 17.sp,
    fontFamily = FontFamily(Font(R.font.georgia)),
    modifier = Modifier.background(Color(0xFFFF00AA), RoundedCornerShape(13.dp)),
  )
}
