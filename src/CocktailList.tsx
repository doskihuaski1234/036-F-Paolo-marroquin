import { useState, useEffect } from 'react'

type Cocktail = {
  idDrink: string
  strDrink: string
  strDrinkThumb: string
}

type CocktailDetail = Cocktail & {
  strIngredient1?: string
  strIngredient2?: string
  strIngredient3?: string
  strIngredient4?: string
  strIngredient5?: string
  strMeasure1?: string
  strMeasure2?: string
  strMeasure3?: string
  strMeasure4?: string
  strMeasure5?: string
  strInstructions?: string
  strCategory?: string
  strAlcoholic?: string
}

type CocktailListProps = {
  currentPage: number
  onPageChange: (page: number) => void
}

function CocktailList({ currentPage, onPageChange }: CocktailListProps) {
  const [cocktails, setCocktails] = useState<Cocktail[]>([])
  const [selectedCocktail, setSelectedCocktail] = useState<CocktailDetail | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  // Configuración de paginación
  const cocktailsPerPage = 10

  // Fetch de cócteles al montar el componente
  useEffect(() => {
    const fetchCocktails = async () => {
      try {
        setLoading(true)
        const response = await fetch(
          'https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Ordinary%20Drink'
        )
        const data = await response.json()
        setCocktails(data.drinks || [])
      } catch (error) {
        console.error('Error fetching cocktails:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCocktails()
  }, [])

  // Obtener detalles del cóctel
  const fetchCocktailDetail = async (id: string) => {
    try {
      const response = await fetch(
        `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`
      )
      const data = await response.json()
      if (data.drinks && data.drinks[0]) {
        setSelectedCocktail(data.drinks[0])
      }
    } catch (error) {
      console.error('Error fetching cocktail detail:', error)
    }
  }

  // Filtrar cócteles por término de búsqueda
  const filteredCocktails = cocktails.filter((c) =>
    c.strDrink.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Calcular índices para la paginación
  const startIndex = (currentPage - 1) * cocktailsPerPage
  const endIndex = startIndex + cocktailsPerPage
  const paginatedCocktails = filteredCocktails.slice(startIndex, endIndex)

  // Calcular el total de páginas
  const calculatedTotalPages = Math.ceil(filteredCocktails.length / cocktailsPerPage) || 1

  // Ajustar página si supera el máximo
  useEffect(() => {
    if (currentPage > calculatedTotalPages && calculatedTotalPages > 0) {
      onPageChange(1)
    }
  }, [searchTerm, calculatedTotalPages, currentPage, onPageChange])

  return (
    <section className="cocktail-list" id="cocteles">
      <div className="section-header">
        <h2>Catálogo de Cócteles</h2>
        <p>Explora nuestra colección de cócteles clásicos y descubre nuevas bebidas favoritas</p>
      </div>

      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Buscar cóctel..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value)
            onPageChange(1)
          }}
        />
      </div>

      {loading ? (
        <div className="loading-state">
          <p>Cargando cócteles...</p>
        </div>
      ) : (
        <>
          <div className="cocktail-grid">
            {paginatedCocktails.map((cocktail) => (
              <div
                key={cocktail.idDrink}
                className="cocktail-card"
                onClick={() => fetchCocktailDetail(cocktail.idDrink)}
              >
                <img
                  src={cocktail.strDrinkThumb}
                  alt={cocktail.strDrink}
                  className="cocktail-image"
                />
                <h3 className="cocktail-name">{cocktail.strDrink}</h3>
              </div>
            ))}
          </div>

          <div className="pagination-info">
            <span>Página {currentPage} de {calculatedTotalPages}</span>
            <span className="cocktail-count">{filteredCocktails.length} cócteles encontrados</span>
          </div>

          <nav className="pagination">
            <button
              className="page-btn"
              onClick={() => onPageChange(1)}
              disabled={currentPage === 1}
            >
              ««
            </button>
            <button
              className="page-btn"
              onClick={() => onPageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            >
              ‹
            </button>

            {Array.from({ length: calculatedTotalPages }, (_, i) => i + 1)
              .slice(Math.max(0, currentPage - 3), Math.min(calculatedTotalPages, currentPage + 2))
              .map((page) => (
                <button
                  key={page}
                  className={`page-btn${page === currentPage ? ' active' : ''}`}
                  onClick={() => onPageChange(page)}
                >
                  {page}
                </button>
              ))}

            <button
              className="page-btn"
              onClick={() => onPageChange(Math.min(calculatedTotalPages, currentPage + 1))}
              disabled={currentPage === calculatedTotalPages}
            >
              ›
            </button>
            <button
              className="page-btn"
              onClick={() => onPageChange(calculatedTotalPages)}
              disabled={currentPage === calculatedTotalPages}
            >
              »»
            </button>
          </nav>
        </>
      )}

      {/* Modal para detalles del cóctel */}
      {selectedCocktail && (
        <div
          className="modal active"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedCocktail(null)
            }
          }}
        >
          <div className="modal-content">
            <button
              className="modal-close"
              onClick={() => setSelectedCocktail(null)}
            >
              ×
            </button>
            <img
              src={selectedCocktail.strDrinkThumb}
              alt={selectedCocktail.strDrink}
              className="modal-image"
            />
            <h2 className="modal-title">{selectedCocktail.strDrink}</h2>

            <div className="modal-section">
              <h3>Información</h3>
              <ul>
                <li>
                  <strong>Categoría:</strong> {selectedCocktail.strCategory || 'N/A'}
                </li>
                <li>
                  <strong>Tipo:</strong> {selectedCocktail.strAlcoholic || 'N/A'}
                </li>
              </ul>
            </div>

            <div className="modal-section">
              <h3>Ingredientes</h3>
              <ul>
                {[1, 2, 3, 4, 5].map((num) => {
                  const ingredient = selectedCocktail[
                    `strIngredient${num}` as keyof CocktailDetail
                  ] as string | undefined
                  const measure = selectedCocktail[
                    `strMeasure${num}` as keyof CocktailDetail
                  ] as string | undefined
                  return ingredient ? (
                    <li key={num}>
                      {measure && <strong>{measure}</strong>} {ingredient}
                    </li>
                  ) : null
                })}
              </ul>
            </div>

            {selectedCocktail.strInstructions && (
              <div className="modal-section">
                <h3>Preparación</h3>
                <p>{selectedCocktail.strInstructions}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

export default CocktailList
