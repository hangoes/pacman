const canvas = document.querySelector('canvas')
console.log(canvas)

const context = canvas.getContext('2d')
const scoreEl = document.querySelector('#scoreEl')
console.log(context)

canvas.width = innerWidth
canvas.height = innerHeight

class Boundary {
    static width = 40
    static height = 40

    constructor({position, image}) {
        this.position = position
        this.width = 40
        this.height = 40
        this.image = image
    }
    draw() {
        //context.fillStyle = 'blue'
        //context.fillRect(this.position.x, this.position.y, this.width, this.height)
        context.drawImage(this.image, this.position.x, this.position.y)
    }
}

class Player {
    constructor({position, velocity}) {
        this.position = position
        this.velocity = velocity
        this.radius = 18
    }
    
    draw() {
        context.beginPath()
        context.arc(this.position.x, this.position.y, this.radius, 0 , Math.PI * 2)
        context.fillStyle = 'yellow'
        context.fill()
        context.closePath()
    }
    update(){
        this.draw()
        this.position.x += this.velocity.x
        this.position.y += this.velocity.y
    }
}


class Ghost {
  static speed = 2
    constructor({position, velocity, color = 'red'}) {
        this.position = position
        this.velocity = velocity
        this.radius = 18
        this.color = color
        this.prevCollisions = []
        this.speed = 2
        this.scared = false
    }
    
    draw() {
        context.beginPath()
        context.arc(this.position.x, this.position.y, this.radius, 0 , Math.PI * 2)
        context.fillStyle = this.scared ? 'blue' : this.color
        context.fill()
        context.closePath()
    }
    update(){
        this.draw()
        this.position.x += this.velocity.x
        this.position.y += this.velocity.y
    }
}

const ghosts = [
    new Ghost ({
        position: {
        x: Boundary.width * 5 + Boundary.width /2,
        y: Boundary.height * 8 + Boundary.height /2
        },
        velocity: {
            x: Ghost.speed,
            y: 0
        }
    }),

    new Ghost ({
        position: {
        x: Boundary.width * 5 + Boundary.width /2,
        y: Boundary.height * 8 + Boundary.height /2
        },
        velocity: {
            x: Ghost.speed,
            y: 0
        },
        color: 'pink'
    }),

    new Ghost ({
        position: {
        x: Boundary.width * 5 + Boundary.width /2,
        y: Boundary.height * 8 + Boundary.height /2
        },
        velocity: {
            x: Ghost.speed,
            y: 0
        },
        color: 'aqua'
    }),

    new Ghost ({
        position: {
        x: Boundary.width * 5 + Boundary.width /2,
        y: Boundary.height * 8 + Boundary.height /2
        },
        velocity: {
            x: Ghost.speed,
            y: 0
        },
        color: 'orange'
    })
]
const pellets = []
class Pellet {
    constructor({position}) {
        this.position = position
        this.radius = 3
    }
    
    draw() {
        context.beginPath()
        context.arc(this.position.x, this.position.y, this.radius, 0 , Math.PI * 2)
        context.fillStyle = 'white'
        context.fill()
        context.closePath()
    }
}

const powerUps = []
class PowerUp {
    constructor({ position }) {
        this.position = position
        this.radius = 8
    }
    
    draw() {
        context.beginPath()
        context.arc(this.position.x, this.position.y, this.radius, 0 , Math.PI * 2)
        context.fillStyle = 'white'
        context.fill()
        context.closePath()
    }
}


const keys = {
    w:{
        pressed: false
    },
    a:{
        pressed: false
    },
    s:{
        pressed: false
    },
    d:{
        pressed: false
    }
}
const boundaries = [] 
let lastKey = ''
let score = 0


const map = [
  ['1', '-', '-', '-', '-', '-', '-', '-', '-', '-', '2'],
  ['|', '.', '.', '.', '.', '.', '.', '.', '.', '.', '|'],
  ['|', '.', 'b', '.', '[', '7', ']', '.', 'b', '.', '|'],
  ['|', '.', '.', '.', '.', '_', '.', '.', '.', '.', '|'],
  ['|', '.', '[', ']', '.', '.', '.', '[', ']', '.', '|'],
  ['|', '.', '.', '.', '.', '^', '.', '.', '.', '.', '|'],
  ['|', '.', 'b', '.', '[', '+', ']', '.', 'b', '.', '|'],
  ['|', '.', '.', '.', '.', '_', '.', '.', '.', '.', '|'],
  ['|', '.', '[', ']', '.', '.', '.', '[', ']', '.', '|'],
  ['|', '.', '.', '.', '.', '^', '.', '.', '.', '.', '|'],
  ['|', '.', 'b', '.', '[', '5', ']', '.', 'b', '.', '|'],
  ['|', '.', '.', '.', '.', '.', '.', '.', '.', 'p', '|'],
  ['4', '-', '-', '-', '-', '-', '-', '-', '-', '-', '3']
]

function createImage(src){
    const image = new Image()
    image.src = src
    return image
}

const image = new Image()
image.src = './assets/pipeHorizontal.png'

const player = new Player(
    {
    position: {
        x: Boundary.width + Boundary.width /2,
        y: Boundary.height + Boundary.height /2
    },
    velocity:{
        x:0,
        y:0
    }
})
    
map.forEach((row, i) => {
  row.forEach((symbol, j) => {
    switch (symbol) {
      case '-':
        boundaries.push(
          new Boundary({
            position: {
              x: Boundary.width * j,
              y: Boundary.height * i
            },
            image: createImage('./assets/pipeHorizontal.png')
          })
        )
        break
      case '|':
        boundaries.push(
          new Boundary({
            position: {
              x: Boundary.width * j,
              y: Boundary.height * i
            },
            image: createImage('./assets/pipeVertical.png')
          })
        )
        break
      case '1':
        boundaries.push(
          new Boundary({
            position: {
              x: Boundary.width * j,
              y: Boundary.height * i
            },
            image: createImage('./assets/pipeCorner1.png')
          })
        )
        break
      case '2':
        boundaries.push(
          new Boundary({
            position: {
              x: Boundary.width * j,
              y: Boundary.height * i
            },
            image: createImage('./assets/pipeCorner2.png')
          })
        )
        break
      case '3':
        boundaries.push(
          new Boundary({
            position: {
              x: Boundary.width * j,
              y: Boundary.height * i
            },
            image: createImage('./assets/pipeCorner3.png')
          })
        )
        break
      case '4':
        boundaries.push(
          new Boundary({
            position: {
              x: Boundary.width * j,
              y: Boundary.height * i
            },
            image: createImage('./assets/pipeCorner4.png')
          })
        )
        break
      case 'b':
        boundaries.push(
          new Boundary({
            position: {
              x: Boundary.width * j,
              y: Boundary.height * i
            },
            image: createImage('./assets/block.png')
          })
        )
        break
      case '[':
        boundaries.push(
          new Boundary({
            position: {
              x: j * Boundary.width,
              y: i * Boundary.height
            },
            image: createImage('./assets/capLeft.png')
          })
        )
        break
      case ']':
        boundaries.push(
          new Boundary({
            position: {
              x: j * Boundary.width,
              y: i * Boundary.height
            },
            image: createImage('./assets/capRight.png')
          })
        )
        break
      case '_':
        boundaries.push(
          new Boundary({
            position: {
              x: j * Boundary.width,
              y: i * Boundary.height
            },
            image: createImage('./assets/capBottom.png')
          })
        )
        break
      case '^':
        boundaries.push(
          new Boundary({
            position: {
              x: j * Boundary.width,
              y: i * Boundary.height
            },
            image: createImage('./assets/capTop.png')
          })
        )
        break
      case '+':
        boundaries.push(
          new Boundary({
            position: {
              x: j * Boundary.width,
              y: i * Boundary.height
            },
            image: createImage('./assets/pipeCross.png')
          })
        )
        break
      case '5':
        boundaries.push(
          new Boundary({
            position: {
              x: j * Boundary.width,
              y: i * Boundary.height
            },
            color: 'blue',
            image: createImage('./assets/pipeConnectorTop.png')
          })
        )
        break
      case '6':
        boundaries.push(
          new Boundary({
            position: {
              x: j * Boundary.width,
              y: i * Boundary.height
            },
            color: 'blue',
            image: createImage('./assets/pipeConnectorRight.png')
          })
        )
        break
      case '7':
        boundaries.push(
          new Boundary({
            position: {
              x: j * Boundary.width,
              y: i * Boundary.height
            },
            color: 'blue',
            image: createImage('./assets/pipeConnectorBottom.png')
          })
        )
        break
      case '8':
        boundaries.push(
          new Boundary({
            position: {
              x: j * Boundary.width,
              y: i * Boundary.height
            },
            image: createImage('./assets/pipeConnectorLeft.png')
          })
        )
        break
      case '.':
        pellets.push(
          new Pellet({
            position: {
              x: j * Boundary.width + Boundary.width / 2,
              y: i * Boundary.height + Boundary.height / 2
            }
          })
        )
        break
      case 'p':
        powerUps.push(
          new PowerUp({
            position: {
              x: j * Boundary.width + Boundary.width / 2,
              y: i * Boundary.height + Boundary.height / 2
            }
          })
        )
        break
    }
  })
})

function circleCollidesWithRectangle({
    circle, rectangle
    }){
    const padding = Boundary.width /2 - circle.radius - 1
    return (circle.position.y - circle.radius + circle.velocity.y <= rectangle.position.y + rectangle.height + padding
    && circle.position.x + circle.radius + circle.velocity.x >= rectangle.position.x - padding
    && circle.position.y + circle.radius + circle.velocity.y >= rectangle.position.y - padding
    && circle.position.x - circle.radius + circle.velocity.x <= rectangle.position.x + rectangle.width + padding
    )
}

let animationId
function animate(){
    animationId = requestAnimationFrame(animate)
    context.clearRect(0, 0, canvas.width, canvas.height)

      if(keys.w.pressed && lastKey === 'w') {
        for(let i = 0; i < boundaries.length; i++){
            const boundary = boundaries[i]
        if(circleCollidesWithRectangle({                //precisa de refatoramento leitura muito dificil
                circle: {
                    ...player, 
                    velocity:{
                        x: 0,
                        y: -5
                    }}, 
                rectangle: boundary
            })
            ){
                player.velocity.y = 0
                break
            } else {
                player.velocity.y = -5
            }
        }
    }
    else if(keys.a.pressed && lastKey === 'a'){
        for(let i = 0; i < boundaries.length; i++){
            const boundary = boundaries[i]
        if(circleCollidesWithRectangle({                //precisa de refatoramento leitura muito dificil
                circle: {
                    ...player, 
                    velocity:{
                        x: -5,
                        y: 0
                    }}, 
                rectangle: boundary
            })
            ){
                player.velocity.x = 0
                break
            } else {
                player.velocity.x = -5
            }
        }
    }
    else if(keys.s.pressed && lastKey === 's'){
        for(let i = 0; i < boundaries.length; i++){
            const boundary = boundaries[i]
        if(circleCollidesWithRectangle({                //precisa de refatoramento leitura muito dificil
                circle: {
                    ...player, 
                    velocity:{
                        x: 0,
                        y: 5
                    }}, 
                rectangle: boundary
            })
            ){
                player.velocity.y = 0
                break
            } else {
                player.velocity.y = 5
            }
        }
    }
    else if(keys.d.pressed && lastKey === 'd'){
        for(let i = 0; i < boundaries.length; i++){
            const boundary = boundaries[i]
        if(circleCollidesWithRectangle({                //precisa de refatoramento leitura muito dificil
                circle: {
                    ...player, 
                    velocity:{
                        x: 5,
                        y: 0
                    }}, 
                rectangle: boundary
            })
            ){
                player.velocity.x = 0
                break
            } else {
                player.velocity.x = 5
            }
        }
    }
      //efeito poderzim
      for(let i = ghosts.length - 1; 0 <= i; i--){
        const ghost = ghosts[i]
      if(
            Math.hypot(
                ghost.position.x - player.position.x, 
                ghost.position.y - player.position.y
            ) < 
        ghost.radius + player.radius
    ){
      if(ghost.scared){
        ghosts.splice(i, 1)
      } else{
      cancelAnimationFrame(animationId)
      console.log('you lose moron lol')
      }

    }
  }

  //ganho meno
  if (pellets.length === 0){
    console.log('you win')
    cancelAnimationFrame(animationId)
  }

      //poderzim
        for(let i = powerUps.length - 1; 0 <= i; i--){
          const powerUp = powerUps[i]
          powerUp.draw()

          if(
            Math.hypot(
                powerUp.position.x - player.position.x, 
                powerUp.position.y - player.position.y
            ) < 
        powerUp.radius + player.radius
    ){
      powerUps.splice(i, 1)
        score += 40
        scoreEl.innerHTML = score

        ghosts.forEach(ghost =>{
          ghost.scared = true

          setTimeout(() => {
            ghost.scared = false
          }, 5000)
        })
    }
  
          
        }
        //pellet
    for(let i = pellets.length - 1; 0 < i; i--){
        const pellet = pellets[i]
        pellet.draw()

        if(
            Math.hypot(
                pellet.position.x - player.position.x, 
                pellet.position.y - player.position.y
            ) < 
        pellet.radius + player.radius
    ){
        pellets.splice(i, 1)
        score += 20
        scoreEl.innerHTML = score
    }
    }
    boundaries.forEach((boundary) =>{
        boundary.draw()

        if (
            circleCollidesWithRectangle({
                circle: player, 
                rectangle: boundary
            })
        ){
            player.velocity.x = 0
            player.velocity.y = 0
        }
    })
    player.update()

        ghosts.forEach((ghost) =>{
        ghost.update()

        

        const collisions = []
        boundaries.forEach(boundary => {
          if(
            !collisions.includes('right') &&
            circleCollidesWithRectangle({                //precisa de refatoramento leitura muito dificil
                circle: {
                    ...ghost, 
                    velocity:{
                        x: ghost.speed,
                        y: 0
                    }
                  }, 
                rectangle: boundary
            })
            ){
              collisions.push('right')
            }

            if(
            !collisions.includes('left') &&
            circleCollidesWithRectangle({                //precisa de refatoramento leitura muito dificil
                circle: {
                    ...ghost, 
                    velocity:{
                        x: -ghost.speed,
                        y: 0
                    }
                  }, 
                rectangle: boundary
            })
            ){
              collisions.push('left')
            }

            if(
            !collisions.includes('up') &&
            circleCollidesWithRectangle({                //precisa de refatoramento leitura muito dificil
                circle: {
                    ...ghost, 
                    velocity:{
                        x: 0,
                        y: -ghost.speed
                    }
                  }, 
                rectangle: boundary
            })
            ){
              collisions.push('up')
            }

            if(
            !collisions.includes('down') &&
            circleCollidesWithRectangle({                //precisa de refatoramento leitura muito dificil
                circle: {
                    ...ghost, 
                    velocity:{
                        x: 0,
                        y: ghost.speed
                    }
                  }, 
                rectangle: boundary
            })
            ){
              collisions.push('down')
            }
        })
        if (collisions.length > ghost.prevCollisions.length)
          ghost.prevCollisions = collisions

        if (JSON.stringify(collisions) !== JSON.stringify(ghost.prevCollisions)){
         // console.log ('fuckme')

          
          if (ghost.velocity.x > 0) ghost.prevCollisions.push('right')
            else if (ghost.velocity.x < 0) ghost.prevCollisions.push('left')
            else if (ghost.velocity.y > 0) ghost.prevCollisions.push('up')
            else if (ghost.velocity.y < 0) ghost.prevCollisions.push('down')

          console.log(collisions)
          console.log(ghost.prevCollisions)

          const pathways = ghost.prevCollisions.filter(collision =>{
            return !collisions.includes(collision)
          })
          console.log ({ pathways })

          const direction = pathways [Math.floor(Math.random() * pathways.length)]

          console.log({ direction })

          switch (direction){
            case 'down':
              ghost.velocity.y = ghost.speed
              ghost.velocity.x = 0
              break

            case 'up':
              ghost.velocity.y = -ghost.speed
              ghost.velocity.x = 0
              break

            case 'right':
              ghost.velocity.y = 0
              ghost.velocity.x = ghost.speed
              break

            case 'left':
              ghost.velocity.y = 0
              ghost.velocity.x = -ghost.speed
              break
          }
          ghost.prevCollisions = []
        }
        //console.log(collisions)
  })
}
  animate()
 






window.addEventListener('keydown', ({key}) => {
    switch(key){
        case 'w':
        keys.w.pressed = true
        lastKey = 'w'
        break

        case 'a':
        keys.a.pressed = true
        lastKey = 'a'
        break

        case 's':
        keys.s.pressed = true
        lastKey = 's'
        break

        case 'd':
        keys.d.pressed = true
        lastKey = 'd'
        break
        
    }

    console.log(player.velocity)

})


console.log(map)

/*
 if (ghost.velocity.x > 0) ghost.prevCollisions.push('right')
          else if (ghost.velocity.x < 0) ghost.prevCollisions.push('left')
          else if (ghost.velocity.y > 0) ghost.prevCollisions.push('up')
          else if (ghost.velocity.y < 0) ghost.prevCollisions.push('down')
          console.log(ghost.prevCollisions)
          console.log(collisions)

          const pathways = ghost.prevCollisions.filter((collision ) => {
              return !collision.includes(collision)
            })
            console.log({pathways})
            const direction = pathways[Math.floor(Math.random() * pathways.lenght)]

            switch(direction){
              case 'down':
                ghost.velocity.y = 5
                ghost.velocity.x = 0
                break

                case 'up':
                ghost.velocity.y = -5
                ghost.velocity.x = 0
                break

                case 'right':
                ghost.velocity.y = 0
                ghost.velocity.x = 5
                break

                case 'left':
                ghost.velocity.y = 0
                ghost.velocity.x = -5
                break

                
            }

            
        }
        ghost.prevCollisions = []
    })

    */