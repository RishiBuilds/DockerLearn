export interface TerminalState {
  history: CommandEntry[];
  currentDirectory: string;
  environment: Map<string, string>;
  containers: SimulatedContainer[];
  images: SimulatedImage[];
  volumes: SimulatedVolume[];
  networks: SimulatedNetwork[];
}

export interface CommandEntry {
  id: string;
  command: string;
  output: string;
  timestamp: Date;
  type: 'input' | 'output' | 'error';
}

export interface SimulatedContainer {
  id: string;
  name: string;
  image: string;
  status: 'running' | 'stopped' | 'exited';
  ports: PortMapping[];
  volumes: string[];
  networks: string[];
  command?: string;
}

export interface SimulatedImage {
  id: string;
  name: string;
  tag: string;
  size: string;
  created: string;
  layers?: string[];
}

export interface SimulatedVolume {
  name: string;
  driver: string;
  mountpoint: string;
}

export interface SimulatedNetwork {
  id: string;
  name: string;
  driver: string;
  scope: string;
}

export interface PortMapping {
  host: string;
  container: string;
}

export interface CommandResult {
  success: boolean;
  output: string;
}

export interface CommandHandler {
  command: string;
  pattern: RegExp;
  execute: (args: string[], state: TerminalState) => CommandResult;
}
