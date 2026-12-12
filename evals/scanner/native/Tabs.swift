// fixture: tab items with and without labels
struct RootView: View {
    var body: some View {
        TabView {
            BoardView()
                .tabItem {
                    Image(systemName: "list.bullet")
                }
            MapView()
                .tabItem {
                    Label("Map", systemImage: "map")
                }
        }
    }
}
