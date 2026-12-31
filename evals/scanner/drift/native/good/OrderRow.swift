struct OrderRow: View {
  static let hint = Color(red: 0.5, green: 0.2, blue: 0.1)
  var body: some View {
    HStack {
      Image(systemName: "shippingbox").font(.system(size: 22))
      Text(order.name).font(.headline).foregroundStyle(Color(hex: "#226766"))
      Text(order.note).font(.custom("WorkSans-Regular", size: 16)).foregroundStyle(.secondary)
    }
    .padding(16)
    .background(Color(red: 255/255, green: 255/255, blue: 255/255), in: RoundedRectangle(cornerRadius: 8))
    .overlay(RoundedRectangle(cornerRadius: 24).stroke(.separator))
    .shadow(color: Color(red: 0.2, green: 0.2, blue: 0.3, opacity: 0.2), radius: 3)
  }
}
