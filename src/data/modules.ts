import type { Module } from '@/types'

export const modules: Module[] = [
  {
    id: 'module-01-intro',
    title: 'What is Docker?',
    description: 'Learn the fundamentals of Docker, containers vs VMs, and why containers revolutionized software deployment.',
    order: 1,
    estimatedTime: 15,
    prerequisites: [],
    concepts: [
      {
        id: 'containers-vs-vms',
        title: 'Containers vs Virtual Machines',
        content: 'Containers share the host OS kernel, making them lightweight and fast. VMs include a full OS, making them heavier but more isolated. Docker containers start in seconds, while VMs take minutes.',
        visualAid: 'DockerArchitecture',
        keyPoints: [
          'Containers share the host OS kernel',
          'VMs include a complete guest OS',
          'Containers are measured in MB, VMs in GB',
          'Containers start in seconds, VMs in minutes'
        ]
      },
      {
        id: 'container-isolation',
        title: 'Container Isolation',
        content: 'Docker uses Linux kernel features like namespaces and cgroups to isolate processes. Each container has its own filesystem, network stack, and process space.',
        keyPoints: [
          'Namespaces provide process isolation',
          'Cgroups limit resource usage',
          'Each container has isolated filesystem',
          'Network isolation between containers'
        ]
      },
      {
        id: 'portability',
        title: 'Build Once, Run Anywhere',
        content: 'Docker containers package applications with all dependencies. This eliminates "it works on my machine" problems and ensures consistent environments across development, testing, and production.',
        keyPoints: [
          'Consistent environment across stages',
          'All dependencies included in image',
          'Works on any Docker-enabled system',
          'Simplifies deployment and scaling'
        ]
      }
    ]
  },
  {
    id: 'module-02-images',
    title: 'Docker Images',
    description: 'Understand Docker images, layered architecture, and how to write Dockerfiles to build custom images.',
    order: 2,
    estimatedTime: 20,
    prerequisites: ['module-01-intro'],
    concepts: [
      {
        id: 'layered-architecture',
        title: 'Layered Architecture',
        content: 'Docker images are built in layers. Each instruction in a Dockerfile creates a new layer. Layers are cached and shared between images, making builds efficient and storage minimal.',
        visualAid: 'ImageLayers',
        keyPoints: [
          'Each Dockerfile instruction = one layer',
          'Layers are read-only and shared',
          'Union filesystem combines layers',
          'Layer caching speeds up builds'
        ]
      },
      {
        id: 'dockerfile-basics',
        title: 'Dockerfile Basics',
        content: 'A Dockerfile is a text file with instructions to build an image. Common instructions include FROM (base image), COPY (add files), RUN (execute commands), and CMD (default command).',
        keyPoints: [
          'FROM sets the base image',
          'COPY adds files to the image',
          'RUN executes build commands',
          'CMD sets the default command'
        ]
      },
      {
        id: 'image-registries',
        title: 'Image Registries',
        content: 'Docker Hub is the default public registry. You can also use private registries. Images are pulled from registries when running containers and pushed after building.',
        keyPoints: [
          'Docker Hub is the default registry',
          'Private registries for enterprise use',
          'docker pull to download images',
          'docker push to upload images'
        ]
      }
    ]
  },
  {
    id: 'module-03-containers',
    title: 'Docker Containers',
    description: 'Master container lifecycle management, port mapping, and essential container operations.',
    order: 3,
    estimatedTime: 25,
    prerequisites: ['module-02-images'],
    concepts: [
      {
        id: 'container-lifecycle',
        title: 'Container Lifecycle',
        content: 'Containers move through states: created, running, paused, stopped, and deleted. Understanding lifecycle management is essential for operating containers effectively.',
        keyPoints: [
          'docker run creates and starts a container',
          'docker stop gracefully stops a container',
          'docker start restarts a stopped container',
          'docker rm removes a stopped container'
        ]
      },
      {
        id: 'port-mapping',
        title: 'Port Mapping',
        content: 'Port mapping (-p flag) connects container ports to host ports. This allows external access to services running inside containers. Format is hostPort:containerPort.',
        keyPoints: [
          '-p flag maps ports',
          'Format: hostPort:containerPort',
          'Multiple ports can be mapped',
          'Without mapping, container is isolated'
        ]
      },
      {
        id: 'container-management',
        title: 'Container Management',
        content: 'Essential commands for managing containers: ps (list), logs (view output), exec (run commands), and inspect (view details). These are your daily tools for container operations.',
        keyPoints: [
          'docker ps lists running containers',
          'docker logs shows container output',
          'docker exec runs commands in containers',
          'docker inspect shows detailed info'
        ]
      }
    ]
  },
  {
    id: 'module-04-compose',
    title: 'Docker Compose',
    description: 'Learn to define and run multi-container applications using Docker Compose and YAML configuration.',
    order: 4,
    estimatedTime: 30,
    prerequisites: ['module-03-containers'],
    concepts: [
      {
        id: 'multi-container-apps',
        title: 'Multi-Container Applications',
        content: 'Real applications often need multiple services (web, database, cache). Docker Compose manages these as a single application stack, handling startup order and networking.',
        keyPoints: [
          'Services work together as an app',
          'Compose manages the stack',
          'Automatic service discovery',
          'Shared networks between services'
        ]
      },
      {
        id: 'yaml-configuration',
        title: 'YAML Configuration',
        content: 'docker-compose.yml defines services, networks, and volumes. YAML uses indentation for structure. Key sections are services, networks, and volumes.',
        keyPoints: [
          'YAML uses indentation',
          'services section defines containers',
          'networks section configures networking',
          'volumes section manages data'
        ]
      },
      {
        id: 'compose-commands',
        title: 'Compose Commands',
        content: 'docker-compose up starts all services. docker-compose down stops and removes them. Use -d for detached mode. docker-compose ps shows running services.',
        keyPoints: [
          'up starts all services',
          'down stops and removes everything',
          '-d flag runs in background',
          'ps shows service status'
        ]
      }
    ]
  },
  {
    id: 'module-05-volumes-networking',
    title: 'Volumes & Networking',
    description: 'Understand data persistence with volumes and container communication through Docker networks.',
    order: 5,
    estimatedTime: 25,
    prerequisites: ['module-04-compose'],
    concepts: [
      {
        id: 'data-persistence',
        title: 'Data Persistence',
        content: 'Containers are ephemeral - data is lost when they are removed. Volumes provide persistent storage that survives container restarts and removals.',
        visualAid: 'ContainerNetwork',
        keyPoints: [
          'Container data is temporary',
          'Volumes persist beyond containers',
          'Bind mounts link host directories',
          'Named volumes managed by Docker'
        ]
      },
      {
        id: 'container-communication',
        title: 'Container Communication',
        content: 'Containers on the same network can communicate using container names as hostnames. Docker provides DNS resolution for easy service discovery.',
        keyPoints: [
          'Containers use names as hostnames',
          'Bridge networks isolate traffic',
          'DNS resolves container names',
          'External access via port mapping'
        ]
      },
      {
        id: 'network-types',
        title: 'Network Types',
        content: 'Docker provides bridge (default isolated), host (shares host network), and none (no network) drivers. Custom networks provide isolation and DNS.',
        keyPoints: [
          'bridge is the default network',
          'host shares host networking',
          'none disables networking',
          'Custom networks for isolation'
        ]
      }
    ]
  }
]
