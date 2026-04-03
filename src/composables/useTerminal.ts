import { ref, computed } from 'vue'
import type { TerminalState, CommandEntry, CommandResult, SimulatedContainer, SimulatedImage } from '@/types/terminal'

const generateId = () => Math.random().toString(36).substring(2, 15)
const generateContainerId = () => Math.random().toString(36).substring(2, 14)

const defaultImages: SimulatedImage[] = [
  { id: generateId(), name: 'nginx', tag: 'latest', size: '187MB', created: '2 weeks ago' },
  { id: generateId(), name: 'node', tag: '18-alpine', size: '176MB', created: '3 weeks ago' },
  { id: generateId(), name: 'mysql', tag: '8.0', size: '538MB', created: '1 month ago' },
  { id: generateId(), name: 'wordpress', tag: 'latest', size: '678MB', created: '2 weeks ago' },
  { id: generateId(), name: 'redis', tag: 'alpine', size: '30MB', created: '3 weeks ago' },
  { id: generateId(), name: 'ubuntu', tag: '22.04', size: '77MB', created: '1 month ago' },
]

export function useTerminal() {
  const state = ref<TerminalState>({
    history: [],
    currentDirectory: '~',
    environment: new Map([['DOCKER_HOST', 'tcp://localhost:2375']]),
    containers: [],
    images: [...defaultImages],
    volumes: [],
    networks: [
      { id: generateId(), name: 'bridge', driver: 'bridge', scope: 'local' },
      { id: generateId(), name: 'host', driver: 'host', scope: 'local' },
      { id: generateId(), name: 'none', driver: 'null', scope: 'local' }
    ]
  })

  const commandHistory = ref<string[]>([])
  const historyIndex = ref(-1)

  const currentHistory = computed(() => state.value.history)

  const executeCommand = (input: string): void => {
    const entry: CommandEntry = {
      id: generateId(),
      command: input,
      output: '',
      timestamp: new Date(),
      type: 'input'
    }

    state.value.history.push(entry)

    if (input.trim() === '') {
      return
    }

    const result = parseAndExecute(input, state.value)
    entry.output = result.output
    entry.type = result.success ? 'output' : 'error'

    commandHistory.value.push(input)
    historyIndex.value = -1
  }

  const parseAndExecute = (input: string, currentState: TerminalState): CommandResult => {
    const parts = input.trim().split(' ')
    const command = parts[0]
    const args = parts.slice(1)

    if (command === 'docker') {
      return handleDockerCommand(args, currentState)
    } else if (command === 'docker-compose') {
      return handleDockerComposeCommand(args, currentState)
    } else if (command === 'clear') {
      state.value.history = []
      return { success: true, output: '' }
    } else if (command === 'help') {
      return { 
        success: true, 
        output: 'Available commands: docker, docker-compose, clear, help\nTry "docker --help" for Docker commands.' 
      }
    }

    return {
      success: false,
      output: `Command not found: ${command}. Available commands: docker, docker-compose, clear, help`
    }
  }

  const handleDockerCommand = (args: string[], currentState: TerminalState): CommandResult => {
    if (args.length === 0) {
      return { success: false, output: 'docker: command requires subcommand. See "docker --help"' }
    }

    const subcommand = args[0]
    const subArgs = args.slice(1)

    switch (subcommand) {
      case '--version':
      case '-v':
        return { success: true, output: 'Docker version 24.0.7, build afdd53b' }
      
      case '--help':
        return { 
          success: true, 
          output: `Usage: docker [OPTIONS] COMMAND

Common Commands:
  run         Run a command in a new container
  ps          List containers
  images      List images
  pull        Pull an image from a registry
  build       Build an image from a Dockerfile
  stop        Stop one or more running containers
  start       Start one or more stopped containers
  rm          Remove one or more containers
  rmi         Remove one or more images
  exec        Execute a command in a running container
  logs        Fetch the logs of a container
  volume      Manage volumes
  network     Manage networks`
        }

      case 'pull':
        return handlePull(subArgs, currentState)
      
      case 'images':
        return handleImages(subArgs, currentState)
      
      case 'run':
        return handleRun(subArgs, currentState)
      
      case 'ps':
        return handlePs(subArgs, currentState)
      
      case 'stop':
        return handleStop(subArgs, currentState)
      
      case 'start':
        return handleStart(subArgs, currentState)
      
      case 'rm':
        return handleRm(subArgs, currentState)
      
      case 'rmi':
        return handleRmi(subArgs, currentState)
      
      case 'build':
        return handleBuild(subArgs, currentState)
      
      case 'exec':
        return handleExec(subArgs, currentState)
      
      case 'logs':
        return handleLogs(subArgs, currentState)
      
      case 'volume':
        return handleVolume(subArgs, currentState)
      
      case 'network':
        return handleNetwork(subArgs, currentState)
      
      case 'tag':
        return handleTag(subArgs, currentState)
      
      default:
        return { success: false, output: `docker: unknown subcommand: ${subcommand}` }
    }
  }

  const handleDockerComposeCommand = (args: string[], currentState: TerminalState): CommandResult => {
    if (args.length === 0) {
      return { success: false, output: 'docker-compose: command requires subcommand' }
    }

    const subcommand = args[0]

    switch (subcommand) {
      case 'up':
        const detached = args.includes('-d') || args.includes('--detach')
        return { 
          success: true, 
          output: detached 
            ? 'Creating network "app_default" with the default driver\nCreating volume "app_db_data" with default driver\nCreating app_db_1 ... done\nCreating app_wordpress_1 ... done'
            : 'Creating network "app_default" with the default driver\nCreating volume "app_db_data" with default driver\nCreating app_db_1 ... done\nCreating app_wordpress_1 ... done\nAttaching to app_db_1, app_wordpress_1'
        }
      
      case 'down':
        const removeVolumes = args.includes('-v') || args.includes('--volumes')
        return { 
          success: true, 
          output: removeVolumes
            ? 'Stopping app_wordpress_1 ... done\nStopping app_db_1 ... done\nRemoving app_wordpress_1 ... done\nRemoving app_db_1 ... done\nRemoving network app_default\nRemoving volume app_db_data'
            : 'Stopping app_wordpress_1 ... done\nStopping app_db_1 ... done\nRemoving app_wordpress_1 ... done\nRemoving app_db_1 ... done\nRemoving network app_default'
        }
      
      case 'ps':
        return { 
          success: true, 
          output: 'NAME                IMAGE               COMMAND                  SERVICE             CREATED             STATUS              PORTS\napp_db_1            mysql:8.0           "docker-entrypoint.s…"   db                  2 minutes ago       Up 2 minutes        3306/tcp, 33060/tcp\napp_wordpress_1     wordpress:latest    "docker-entrypoint.s…"   wordpress           2 minutes ago       Up 2 minutes        0.0.0.0:8080->80/tcp'
        }
      
      default:
        return { success: false, output: `docker-compose: unknown subcommand: ${subcommand}` }
    }
  }

  const handlePull = (args: string[], currentState: TerminalState): CommandResult => {
    if (args.length === 0 || !args[0]) {
      return { success: false, output: 'docker pull requires exactly 1 argument' }
    }

    const imageName = args[0]
    const [name = '', tag = 'latest'] = imageName.split(':')

    const existingImage = currentState.images.find(img => img.name === name && img.tag === tag)
    if (existingImage) {
      return { success: true, output: `Using default tag: ${tag}\n${name}:${tag} is already up to date` }
    }

    const newImage: SimulatedImage = {
      id: generateId(),
      name,
      tag,
      size: '150MB',
      created: 'Just now'
    }
    state.value.images.push(newImage)

    return { 
      success: true, 
      output: `Using default tag: ${tag}\n${tag}: Pulling from library/${name}\nDigest: sha256:${generateId()}\nStatus: Downloaded newer image for ${name}:${tag}\ndocker.io/library/${name}:${tag}` 
    }
  }

  const handleImages = (args: string[], currentState: TerminalState): CommandResult => {
    if (currentState.images.length === 0) {
      return { success: true, output: 'REPOSITORY   TAG       IMAGE ID   CREATED   SIZE' }
    }

    const output = ['REPOSITORY   TAG       IMAGE ID   CREATED   SIZE']
    currentState.images.forEach(img => {
      const shortId = img.id.substring(0, 12)
      output.push(`${img.name.padEnd(12)} ${img.tag.padEnd(9)} ${shortId.padEnd(10)} ${img.created.padEnd(9)} ${img.size}`)
    })

    return { success: true, output: output.join('\n') }
  }

  const handleRun = (args: string[], currentState: TerminalState): CommandResult => {
    let detach = false
    let name = ''
    let ports: { host: string; container: string }[] = []
    let volumes: string[] = []
    let networks: string[] = []
    let imageName = ''

    for (let i = 0; i < args.length; i++) {
      const arg = args[i]
      if (!arg) continue
      if (arg === '-d' || arg === '--detach') {
        detach = true
      } else if (arg === '--name' && i + 1 < args.length) {
        const nextArg = args[++i]
        if (nextArg) name = nextArg
      } else if ((arg === '-p' || arg === '--publish') && i + 1 < args.length) {
        const nextArg = args[++i]
        if (nextArg) {
          const [host = '', container = ''] = nextArg.split(':')
          ports.push({ host, container })
        }
      } else if ((arg === '-v' || arg === '--volume') && i + 1 < args.length) {
        const nextArg = args[++i]
        if (nextArg) volumes.push(nextArg)
      } else if ((arg === '--network') && i + 1 < args.length) {
        const nextArg = args[++i]
        if (nextArg) networks.push(nextArg)
      } else if (!arg.startsWith('-') && !imageName) {
        imageName = arg
      }
    }

    if (!imageName) {
      return { success: false, output: 'docker run requires at least 1 argument' }
    }

    const [imgName, imgTag = 'latest'] = imageName.split(':')
    const image = currentState.images.find(img => img.name === imgName && img.tag === imgTag)

    if (!image) {
      return { 
        success: false, 
        output: `Unable to find image '${imageName}' locally\ndocker: Error response from daemon: pull access denied for ${imgName}, repository does not exist or may require 'docker login'.` 
      }
    }

    const containerName = name || `${imgName}_${generateContainerId().substring(0, 6)}`
    const container: SimulatedContainer = {
      id: generateContainerId(),
      name: containerName,
      image: imageName,
      status: 'running',
      ports,
      volumes,
      networks: networks.length > 0 ? networks : ['bridge'],
      command: imgName === 'nginx' ? 'nginx -g daemon off;' : 'sh'
    }

    state.value.containers.push(container)

    if (detach) {
      return { success: true, output: container.id.substring(0, 12) }
    }

    return { success: true, output: `Running container ${containerName}...` }
  }

  const handlePs = (args: string[], currentState: TerminalState): CommandResult => {
    const showAll = args.includes('-a') || args.includes('--all')
    const containers = showAll 
      ? currentState.containers 
      : currentState.containers.filter(c => c.status === 'running')

    if (containers.length === 0) {
      return { success: true, output: 'CONTAINER ID   IMAGE   COMMAND   CREATED   STATUS    PORTS   NAMES' }
    }

    const output = ['CONTAINER ID   IMAGE             COMMAND                  CREATED          STATUS          PORTS                   NAMES']
    containers.forEach(c => {
      const ports = c.ports.map(p => `0.0.0.0:${p.host}->${p.container}/tcp`).join(', ')
      output.push(`${c.id.substring(0, 12)}   ${c.image.padEnd(17)} "${(c.command || 'sh').substring(0, 20)}"   2 minutes ago   ${c.status.padEnd(15)} ${ports.padEnd(23)} ${c.name}`)
    })

    return { success: true, output: output.join('\n') }
  }

  const handleStop = (args: string[], currentState: TerminalState): CommandResult => {
    if (args.length === 0 || !args[0]) {
      return { success: false, output: 'docker stop requires at least 1 argument' }
    }

    const containerName = args[0]
    const container = currentState.containers.find(c => c.name === containerName || c.id.startsWith(containerName))

    if (!container) {
      return { success: false, output: `Error response from daemon: No such container: ${containerName}` }
    }

    container.status = 'stopped'
    return { success: true, output: containerName }
  }

  const handleStart = (args: string[], currentState: TerminalState): CommandResult => {
    if (args.length === 0 || !args[0]) {
      return { success: false, output: 'docker start requires at least 1 argument' }
    }

    const containerName = args[0]
    const container = currentState.containers.find(c => c.name === containerName || c.id.startsWith(containerName))

    if (!container) {
      return { success: false, output: `Error response from daemon: No such container: ${containerName}` }
    }

    container.status = 'running'
    return { success: true, output: containerName }
  }

  const handleRm = (args: string[], currentState: TerminalState): CommandResult => {
    if (args.length === 0) {
      return { success: false, output: 'docker rm requires at least 1 argument' }
    }

    const force = args.includes('-f') || args.includes('--force')
    const containerName = args.find(arg => !arg.startsWith('-'))

    if (!containerName) {
      return { success: false, output: 'docker rm requires at least 1 argument' }
    }

    const containerIndex = currentState.containers.findIndex(c => c.name === containerName || c.id.startsWith(containerName))

    if (containerIndex === -1) {
      return { success: false, output: `Error response from daemon: No such container: ${containerName}` }
    }

    const container = currentState.containers[containerIndex]
    if (!container) {
      return { success: false, output: `Error response from daemon: No such container: ${containerName}` }
    }
    if (container.status === 'running' && !force) {
      return { success: false, output: `Error response from daemon: You cannot remove a running container ${container.id.substring(0, 12)}. Stop the container before attempting removal or force remove` }
    }

    state.value.containers.splice(containerIndex, 1)
    return { success: true, output: containerName }
  }

  const handleRmi = (args: string[], currentState: TerminalState): CommandResult => {
    if (args.length === 0) {
      return { success: false, output: 'docker rmi requires at least 1 argument' }
    }

    const force = args.includes('-f') || args.includes('--force')
    const imageName = args.find(arg => !arg.startsWith('-'))

    if (!imageName) {
      return { success: false, output: 'docker rmi requires at least 1 argument' }
    }

    const [name = '', tag = 'latest'] = imageName.split(':')
    const imageIndex = currentState.images.findIndex(img => img.name === name && img.tag === tag)

    if (imageIndex === -1) {
      return { success: false, output: `Error response from daemon: No such image: ${imageName}` }
    }

    const imageToDelete = currentState.images[imageIndex]
    if (!imageToDelete) {
      return { success: false, output: `Error response from daemon: No such image: ${imageName}` }
    }

    const containersUsingImage = currentState.containers.filter(c => c.image === imageName || c.image.startsWith(name))
    if (containersUsingImage.length > 0 && !force) {
      return { success: false, output: `Error response from daemon: conflict: unable to delete ${imageToDelete.id.substring(0, 12)} (must be forced) - image is being used by running container ${containersUsingImage[0]?.id.substring(0, 12)}` }
    }

    state.value.images.splice(imageIndex, 1)
    return { success: true, output: `Untagged: ${imageName}\nDeleted: sha256:${generateId()}` }
  }

  const handleBuild = (args: string[], currentState: TerminalState): CommandResult => {
    const tagIndex = args.indexOf('-t')
    const tagName = tagIndex !== -1 && tagIndex + 1 < args.length ? args[tagIndex + 1] : 'latest'
    const safeTagName = tagName || 'latest'
    const [name = 'myapp', tag = 'latest'] = safeTagName.split(':')

    const newImage: SimulatedImage = {
      id: generateId(),
      name,
      tag,
      size: '125MB',
      created: 'Just now'
    }
    state.value.images.push(newImage)

    return { 
      success: true, 
      output: `Sending build context to Docker daemon  12.34kB\nStep 1/6 : FROM node:18-alpine\n ---> ${generateId().substring(0, 12)}\nStep 2/6 : WORKDIR /app\n ---> Running in ${generateId().substring(0, 12)}\n ---> ${generateId().substring(0, 12)}\nStep 3/6 : COPY package*.json ./\n ---> ${generateId().substring(0, 12)}\nStep 4/6 : RUN npm install\n ---> Running in ${generateId().substring(0, 12)}\n ---> ${generateId().substring(0, 12)}\nStep 5/6 : COPY . .\n ---> ${generateId().substring(0, 12)}\nStep 6/6 : CMD ["node", "server.js"]\n ---> Running in ${generateId().substring(0, 12)}\n ---> ${generateId().substring(0, 12)}\nSuccessfully built ${generateId().substring(0, 12)}\nSuccessfully tagged ${tagName}` 
    }
  }

  const handleExec = (args: string[], currentState: TerminalState): CommandResult => {
    return { success: true, output: '#' }
  }

  const handleLogs = (args: string[], currentState: TerminalState): CommandResult => {
    return { 
      success: true, 
      output: '/docker-entrypoint.sh: /docker-entrypoint.d/ is not empty, will attempt to perform configuration\n/docker-entrypoint.sh: Looking for shell scripts in /docker-entrypoint.d/\n/docker-entrypoint.sh: Launching /docker-entrypoint.d/10-listen-on-ipv6-by-default.sh\n10-listen-on-ipv6-by-default.sh: info: Getting the checksum of /etc/nginx/conf.d/default.conf'
    }
  }

  const handleVolume = (args: string[], currentState: TerminalState): CommandResult => {
    if (args.length === 0) {
      return { success: false, output: 'docker volume requires subcommand' }
    }

    const subcommand = args[0]

    switch (subcommand) {
      case 'create':
        if (args.length < 2 || !args[1]) {
          return { success: false, output: 'docker volume create requires volume name' }
        }
        const volName = args[1]
        state.value.volumes.push({
          name: volName,
          driver: 'local',
          mountpoint: `/var/lib/docker/volumes/${volName}/_data`
        })
        return { success: true, output: volName }
      
      case 'ls':
        if (currentState.volumes.length === 0) {
          return { success: true, output: 'DRIVER    VOLUME NAME' }
        }
        const volOutput = ['DRIVER    VOLUME NAME']
        currentState.volumes.forEach(v => {
          volOutput.push(`${v.driver.padEnd(9)} ${v.name}`)
        })
        return { success: true, output: volOutput.join('\n') }
      
      case 'rm':
        if (args.length < 2 || !args[1]) {
          return { success: false, output: 'docker volume rm requires volume name' }
        }
        const volToRemove = args[1]
        const volIndex = currentState.volumes.findIndex(v => v.name === volToRemove)
        if (volIndex === -1) {
          return { success: false, output: `Error: No such volume: ${volToRemove}` }
        }
        state.value.volumes.splice(volIndex, 1)
        return { success: true, output: volToRemove }
      
      default:
        return { success: false, output: `docker volume: unknown subcommand: ${subcommand}` }
    }
  }

  const handleNetwork = (args: string[], currentState: TerminalState): CommandResult => {
    if (args.length === 0) {
      return { success: false, output: 'docker network requires subcommand' }
    }

    const subcommand = args[0]

    switch (subcommand) {
      case 'create':
        if (args.length < 2 || !args[1]) {
          return { success: false, output: 'docker network create requires network name' }
        }
        const netName = args[1]
        state.value.networks.push({
          id: generateId(),
          name: netName,
          driver: 'bridge',
          scope: 'local'
        })
        return { success: true, output: generateId() }
      
      case 'ls':
        const netOutput = ['NETWORK ID     NAME      DRIVER    SCOPE']
        currentState.networks.forEach(n => {
          netOutput.push(`${n.id.substring(0, 12).padEnd(14)} ${n.name.padEnd(9)} ${n.driver.padEnd(9)} ${n.scope}`)
        })
        return { success: true, output: netOutput.join('\n') }
      
      default:
        return { success: false, output: `docker network: unknown subcommand: ${subcommand}` }
    }
  }

  const handleTag = (args: string[], currentState: TerminalState): CommandResult => {
    if (args.length < 2 || !args[0] || !args[1]) {
      return { success: false, output: 'docker tag requires 2 arguments' }
    }

    const sourceImage = args[0]
    const targetTag = args[1]

    const [sourceName = '', sourceTag = 'latest'] = sourceImage.split(':')
    const image = currentState.images.find(img => img.name === sourceName && img.tag === sourceTag)

    if (!image) {
      return { success: false, output: `Error response from daemon: No such image: ${sourceImage}` }
    }

    const safeTargetTag = targetTag || 'latest'
    const [targetName = '', targetTagName = 'latest'] = safeTargetTag.split(':')
    const newImage: SimulatedImage = {
      id: image.id,
      name: targetName,
      tag: targetTagName,
      size: image.size,
      created: image.created
    }
    state.value.images.push(newImage)

    return { success: true, output: '' }
  }

  const resetTerminal = () => {
    state.value.history = []
    state.value.containers = []
    state.value.volumes = []
    state.value.images = [...defaultImages]
    state.value.networks = [
      { id: generateId(), name: 'bridge', driver: 'bridge', scope: 'local' },
      { id: generateId(), name: 'host', driver: 'host', scope: 'local' },
      { id: generateId(), name: 'none', driver: 'null', scope: 'local' }
    ]
    commandHistory.value = []
    historyIndex.value = -1
  }

  const getPreviousCommand = (): string | null => {
    if (commandHistory.value.length === 0) return null
    historyIndex.value = Math.min(historyIndex.value + 1, commandHistory.value.length - 1)
    const cmd = commandHistory.value[commandHistory.value.length - 1 - historyIndex.value]
    return cmd ?? null
  }

  const getNextCommand = (): string | null => {
    if (historyIndex.value <= 0) {
      historyIndex.value = -1
      return null
    }
    historyIndex.value--
    const cmd = commandHistory.value[commandHistory.value.length - 1 - historyIndex.value]
    return cmd ?? null
  }

  return {
    state,
    currentHistory,
    executeCommand,
    resetTerminal,
    getPreviousCommand,
    getNextCommand
  }
}

