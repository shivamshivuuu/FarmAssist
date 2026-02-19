import FarmerSlider from '../Layout/FarmerSlider'

export default function FarmerSliderExample() {
  return (
    <div className="min-h-screen bg-background p-8 flex items-center justify-center">
      <div className="max-w-md">
        <h2 className="text-2xl font-bold text-foreground mb-4 text-center">Farmer Slider Component</h2>
        <p className="text-muted-foreground mb-8 text-center">
          Auto-advancing slider showcasing farmer success stories with manual navigation controls.
        </p>
        <FarmerSlider />
      </div>
    </div>
  )
}