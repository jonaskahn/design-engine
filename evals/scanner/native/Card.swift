struct Card: View {
  var body: some View {
    Text("Hello")
      .overlay(
        Rectangle().frame(height: 1).foregroundStyle(.separator),
        alignment: .bottom
      )
  }
}
