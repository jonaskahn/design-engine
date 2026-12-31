struct Cover: View {
  var body: some View {
    LinearGradient(colors: [.clear, .black.opacity(0.6)], startPoint: .top, endPoint: .bottom)
    LinearGradient(colors: [.orange, .pink], startPoint: .top, endPoint: .bottom)
  }
}
