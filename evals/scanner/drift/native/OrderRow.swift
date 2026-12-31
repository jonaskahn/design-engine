struct OrderRow: View {
  var body: some View {
    Text(order.name)
      .font(.custom("Georgia", size: 17))
      .background(Color(red: 1.0, green: 0.0, blue: 0.67))
      .cornerRadius(13)
  }
}
