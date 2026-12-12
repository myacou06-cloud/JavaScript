const sliderArray = [
    '1.jpg',
    '2.jpg',
    '3.jpg',
    '4.jpg',
    '5.jpg',
    '6.png'
]

const canvasSlider = document.getElementById('canvas2')
const ctx2 = canvasSlider.getContext('2d')


let sliderPosition = 0
const sliderImages = []

sliderArray.forEach((src, index) => {
    const image = new Image()
    image.src = src

    image.onload = function () {
        if (index === sliderPosition){
            drawSlide()
        }
    }

    image.onerror = function(){
        console.error(`не вдалося завантажити: ${src}`)
    }

    sliderImages.push(image)
})

function drawSlide() {
    const image = sliderImages[sliderPosition]

    ctx2.clearRect(
        0, 0,
        canvasSlider.width, canvasSlider.height
    )

    if(!image || !image.complete || image.naturalWidht === 0){
        return
    }

    const scale = Math.min(
        canvasSlider.width / image.width,
        canvasSlider.height / image.height
    )

    const width = image.width * scale
    const height = image.height * scale

    const x = (canvasSlider.width - width)/2
    const y = (canvasSlider.height - height)/2

    ctx2.drawImage(image, x, y, width, height)
}

drawSlide()

const buttonLeft = document.getElementById("leftButton")
const buttonRight = document.getElementById("rightButton")

function changeSlide(direction) {
    sliderPosition += direction
    if(sliderPosition<0){
        sliderPosition = 0
    }
    if (sliderPosition >=sliderImages.length) {
        sliderPosition = sliderImages.length -1
    }

    drawSlide()
}

buttonLeft.addEventListener('click', function() {
    changeSlide(-1)
})

buttonRight.addEventListener('click', function() {
    changeSlide(1)
})