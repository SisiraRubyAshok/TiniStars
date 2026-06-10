import { Controller } from "@hotwired/stimulus"

export default class extends Controller {

  pop() {
    const sound = document.getElementById("pop-sound")

    sound.currentTime = 0
    sound.play()

    this.element.classList.add("popped")
    setTimeout(() => {

      this.element.classList.remove("popped")

      this.element.style.top =
        `${Math.random() * 70}%`

      this.element.style.left = "-200px"

    }, 400)

  }

    spawnCloud() {

    const cloud = document.createElement("div")

    cloud.className = "cloud"

    cloud.setAttribute("data-controller", "cloud")
    cloud.setAttribute("data-action", "click->cloud#pop")

    cloud.style.top = `${Math.random() * 70}%`
    cloud.style.left = `${Math.random() * 90}%`

    document
      .getElementById("cloud-container")
      .appendChild(cloud)
  }

}