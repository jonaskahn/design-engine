import SwiftUI
struct Player: View {
    var body: some View {
        HStack { Button("Play", systemImage: "play.fill") { play() }; ProgressView(value: 0.3) }
            .padding(16).background(.background.secondary, in: .rect(cornerRadius: 12))
    }
}
