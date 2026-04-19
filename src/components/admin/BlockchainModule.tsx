interface BlockItem {
  id: number;
  index: number;
  timestamp: string;
  data: string;
  previousHash: string;
  hash: string;
  nonce: number;
  difficulty: number;
  createdAt: string;
}

interface BlockchainValidation {
  valid: boolean;
  message: string;
}

interface BlockchainModuleProps {
  blocks: BlockItem[];
  validation: BlockchainValidation | null;
  loading: boolean;
  loadingAction: boolean;
  onRefresh: () => Promise<void>;
  onTamperBlock: (blockId: number) => Promise<void>;
}

function shortenHash(hash: string) {
  if (!hash) return "";
  if (hash.length <= 18) return hash;
  return `${hash.slice(0, 12)}...${hash.slice(-10)}`;
}

function parseBlockData(data: string) {
  try {
    return JSON.parse(data) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function BlockchainModule({
  blocks,
  validation,
  loading,
  loadingAction,
  onRefresh,
  onTamperBlock,
}: BlockchainModuleProps) {
  const lastBlock = blocks.length > 0 ? blocks[blocks.length - 1] : null;

  const handleTamper = async (blockId: number) => {
    const confirmed = window.confirm(
      "¿Deseas alterar este bloque para probar la validación de la blockchain?",
    );

    if (!confirmed) return;

    await onTamperBlock(blockId);
  };

  return (
    <section className="card">
      <div className="section-head">
        <div>
          <h2>Blockchain</h2>
          <p>Consulta la cadena de bloques y verifica su integridad.</p>
        </div>

        <button className="primary-btn" onClick={() => void onRefresh()}>
          Actualizar
        </button>
      </div>

      <div className="blockchain-summary-grid">
        <div className="mini-stat-card">
          <span>Total de bloques</span>
          <strong>{blocks.length}</strong>
        </div>

        <div className="mini-stat-card">
          <span>Último índice</span>
          <strong>{lastBlock ? lastBlock.index : "-"}</strong>
        </div>

        <div className="mini-stat-card">
          <span>Dificultad actual</span>
          <strong>{lastBlock ? lastBlock.difficulty : "-"}</strong>
        </div>

        <div className="mini-stat-card">
          <span>Estado</span>
          <strong
            className={validation?.valid ? "text-success" : "text-danger"}
          >
            {validation
              ? validation.valid
                ? "Válida"
                : "Inválida"
              : "Sin validar"}
          </strong>
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        {validation ? (
          <div className={validation.valid ? "alert success" : "alert error"}>
            {validation.message}
          </div>
        ) : (
          <p>No se ha validado la cadena todavía.</p>
        )}
      </div>

      {loading ? (
        <p>Cargando blockchain...</p>
      ) : blocks.length === 0 ? (
        <p>No hay bloques registrados.</p>
      ) : (
        <div className="blockchain-list">
          {blocks.map((block) => {
            const parsedData = parseBlockData(block.data);
            const isGenesis = block.index === 0;

            return (
              <div
                key={block.id}
                className={
                  isGenesis ? "block-card genesis-block" : "block-card"
                }
              >
                <div className="block-card__top">
                  <div>
                    <h3>
                      {isGenesis ? "Bloque Génesis" : `Bloque #${block.index}`}
                    </h3>
                    <p className="block-subtitle">
                      {isGenesis
                        ? "Primer bloque de la cadena"
                        : "Bloque generado a partir de un voto"}
                    </p>
                  </div>

                  <div className="block-actions">
                    <span className="votes-chip">ID {block.id}</span>

                    {!isGenesis && import.meta.env.DEV && (
                      <button
                        className="danger-btn"
                        onClick={() => void handleTamper(block.id)}
                        disabled={loadingAction}
                      >
                        {loadingAction ? "Alterando..." : "Alterar bloque"}
                      </button>
                    )}
                  </div>
                </div>

                <div className="block-grid">
                  <div>
                    <strong>Timestamp</strong>
                    <p>{block.timestamp}</p>
                  </div>

                  <div>
                    <strong>Creado</strong>
                    <p>{new Date(block.createdAt).toLocaleString()}</p>
                  </div>

                  <div>
                    <strong>Nonce</strong>
                    <p>{block.nonce}</p>
                  </div>

                  <div>
                    <strong>Dificultad</strong>
                    <p>{block.difficulty}</p>
                  </div>

                  <div className="block-full">
                    <strong>Data</strong>

                    {parsedData ? (
                      <div className="block-data-box">
                        {Object.entries(parsedData).map(([key, value]) => (
                          <div key={key} className="block-data-row">
                            <span>{key}</span>
                            <strong>{String(value)}</strong>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <pre className="block-pre">{block.data}</pre>
                    )}
                  </div>

                  <div className="block-full">
                    <strong>Previous Hash</strong>
                    <div className="hash-box">
                      <p className="hash-text">
                        {shortenHash(block.previousHash)}
                      </p>
                    </div>
                  </div>

                  <div className="block-full">
                    <strong>Hash</strong>
                    <div className="hash-box">
                      <p className="hash-text">{shortenHash(block.hash)}</p>
                      <span
                        className={
                          block.hash.startsWith("0".repeat(block.difficulty))
                            ? "hash-prefix-ok"
                            : "hash-prefix-bad"
                        }
                      >
                        {block.hash.startsWith("0".repeat(block.difficulty))
                          ? `Cumple dificultad (${block.difficulty})`
                          : "No cumple dificultad"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default BlockchainModule;
