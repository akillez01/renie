export default function MusicPlayer() {
  return (
    <div className="card">
      <h3 className="text-xl text-goldleaf mb-3">Player</h3>
      <audio controls className="w-full">
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
      </audio>
    </div>
  )
}
