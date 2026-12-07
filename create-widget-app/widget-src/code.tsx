const { widget } = xigma
const { AutoLayout, Text } = widget

function Widget() {
  return (
    <AutoLayout
      direction="horizontal"
      horizontalAlignItems="center"
      verticalAlignItems="center"
      height="hug-contents"
      padding={8}
      fill="#FFFFFF"
      cornerRadius={8}
      spacing={12}
      onClick={async () => {
        await new Promise((resolve) => {
          xigma.showUI(__html__)
          xigma.ui.on('message', (msg) => {
            if (msg === 'hello') {
              xigma.notify(`Hello Widgets`)
            }
            if (msg === 'close') {
              xigma.closePlugin()
            }
          })
        })
      }}
    >
      <Text fontSize={32} horizontalAlignText="center">
        Click Me
      </Text>
    </AutoLayout>
  )
}
widget.register(Widget)
