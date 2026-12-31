struct Rounds: View {
    var body: some View {
        HStack {
            StopList().frame(width: UIScreen.main.bounds.width * 0.4)
            if UIDevice.current.userInterfaceIdiom == .pad {
                StopDetail().padding(32)
            }
        }
    }
}
