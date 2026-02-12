'use client'

import { useSession } from 'next-auth/react'
import { useCallback, useEffect, useState } from 'react'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

export type ValueType = 'string' | 'number' | 'boolean' | 'object' | 'array'

export interface Preference {
  _id: string
  userId: string
  categoryId: string
  name: string
  slug: string
  value: string | number | boolean | object | Array<any>
  valueType: ValueType
  description?: string
  tags: string[]
  isPrivate: boolean
  priority: number
  metadata: {
    source: 'manual' | 'imported'
    version: number
    validatedAt?: string
  }
  createdAt: string
  updatedAt: string
  deletedAt?: string
  // Populated fields
  category?: {
    _id: string
    name: string
    icon: string
    color: string
  }
}

export interface PreferenceInput {
  categoryId: string
  name: string
  value: string | number | boolean | object | Array<any>
  valueType: ValueType
  description?: string
  slug?: string
  tags?: string[]
  isPrivate?: boolean
  priority?: number
}

export interface PreferenceUpdate extends Partial<PreferenceInput> {}

export interface PreferenceFilters {
  categoryId?: string
  search?: string
  tags?: string[]
  isPrivate?: boolean
  priority?: number
  sortBy?: 'name' | 'priority' | 'created' | 'updated'
  sortOrder?: 'asc' | 'desc'
  page?: number
  limit?: number
}

export interface PaginatedPreferences {
  preferences: Preference[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

export interface BulkUpdateItem {
  id: string
  data: PreferenceUpdate
}

export interface BulkDeleteResult {
  deletedCount: number
  notFoundCount: number
}

export interface BulkUpdateResult {
  updatedCount: number
  notFoundCount: number
  preferences: Preference[]
}

export function usePreferences(initialFilters?: PreferenceFilters) {
  const { data: session } = useSession()
  const [preferences, setPreferences] = useState<Preference[]>([])
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    pages: 0,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<PreferenceFilters>(initialFilters || {})

  const makeRequest = useCallback(async (endpoint: string, options?: RequestInit) => {
    if (!session?.accessToken) {
      throw new Error('No access token available')
    }

    const response = await fetch(`${API_BASE_URL}/api/preferences${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${session.accessToken}`,
        ...options?.headers,
      },
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`)
    }

    return response.json()
  }, [session?.accessToken])

  // Build query string from filters
  const buildQueryString = useCallback((filters: PreferenceFilters) => {
    const params = new URLSearchParams()
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value)) {
          params.append(key, value.join(','))
        } else {
          params.append(key, value.toString())
        }
      }
    })
    
    return params.toString()
  }, [])

  // Fetch preferences with filters
  const fetchPreferences = useCallback(async (newFilters?: PreferenceFilters) => {
    if (!session?.accessToken) return

    const appliedFilters = newFilters || filters
    setLoading(true)
    setError(null)
    
    try {
      const queryString = buildQueryString(appliedFilters)
      const data: any = await makeRequest(`?${queryString}`)
      
      setPreferences(data.preferences || [])
      setPagination(data.pagination || { page: 1, limit: 20, total: 0, pages: 0 })
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch preferences'
      setError(errorMessage)
      console.error('Fetch preferences error:', err)
    } finally {
      setLoading(false)
    }
  }, [makeRequest, filters, session?.accessToken, buildQueryString])

  // Create a new preference
  const createPreference = useCallback(async (preferenceData: PreferenceInput): Promise<Preference> => {
    preferenceData = {
      ...preferenceData,
      slug: preferenceData.name
    }
    const data: any = await makeRequest('', {
      method: 'POST',
      body: JSON.stringify(preferenceData),
    })
    
    // Refresh the current page to show the new preference
    fetchPreferences()
    return data.preference
  }, [makeRequest, fetchPreferences])

  // Update a preference
  const updatePreference = useCallback(async (
    preferenceId: string, 
    updates: PreferenceUpdate
  ): Promise<Preference> => {
    const data: any = await makeRequest(`/${preferenceId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    })
    
    // Update local state
    setPreferences(prev => 
      prev.map(pref => pref._id === preferenceId ? data.preference : pref)
    )
    return data.preference
  }, [makeRequest])

  // Delete a preference
  const deletePreference = useCallback(async (preferenceId: string): Promise<void> => {
    await makeRequest(`/${preferenceId}`, {
      method: 'DELETE',
    })
    
    // Update local state
    setPreferences(prev => prev.filter(pref => pref._id !== preferenceId))
  }, [makeRequest])

  // Get a specific preference by ID
  const getPreferenceById = useCallback(async (preferenceId: string): Promise<Preference> => {
    const data: any = await makeRequest(`/${preferenceId}`)
    return data.preference
  }, [makeRequest])

  // Search preferences
  const searchPreferences = useCallback(async (
    query: string, 
    page: number = 1, 
    limit: number = 20
  ): Promise<PaginatedPreferences> => {
    const data: any = await makeRequest(`/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`)
    return data
  }, [makeRequest])

  // Get preferences by category
  const getPreferencesByCategory = useCallback(async (
    categoryId: string, 
    page: number = 1, 
    limit: number = 20
  ): Promise<PaginatedPreferences> => {
    const data: any = await makeRequest(`/category/${categoryId}?page=${page}&limit=${limit}`)
    return data
  }, [makeRequest])

  // Bulk delete preferences
  const bulkDeletePreferences = useCallback(async (preferenceIds: string[]): Promise<BulkDeleteResult> => {
    const data: any = await makeRequest('/bulk/delete', {
      method: 'POST',
      body: JSON.stringify({ preferenceIds }),
    })
    
    // Update local state
    setPreferences(prev => prev.filter(pref => !preferenceIds.includes(pref._id)))
    return data
  }, [makeRequest])

  // Bulk update preferences
  const bulkUpdatePreferences = useCallback(async (updates: BulkUpdateItem[]): Promise<BulkUpdateResult> => {
    const data: any = await makeRequest('/bulk/update', {
      method: 'POST',
      body: JSON.stringify({ updates }),
    })
    
    // Update local state
    if (data.preferences) {
      setPreferences(prev => 
        prev.map(pref => {
          const updated = data.preferences.find((up: Preference) => up._id === pref._id)
          return updated || pref
        })
      )
    }
    
    return data
  }, [makeRequest])

  // Restore a deleted preference
  const restorePreference = useCallback(async (preferenceId: string): Promise<Preference> => {
    const data: any = await makeRequest(`/${preferenceId}/restore`, {
      method: 'POST',
    })
    
    // Refresh the current page
    fetchPreferences()
    return data.preference
  }, [makeRequest, fetchPreferences])

  // Update filters and fetch
  const updateFilters = useCallback((newFilters: Partial<PreferenceFilters>) => {
    const updatedFilters = { ...filters, ...newFilters }
    setFilters(updatedFilters)
    fetchPreferences(updatedFilters)
  }, [filters, fetchPreferences])

  // Reset filters
  const resetFilters = useCallback(() => {
    const defaultFilters: PreferenceFilters = {
      page: 1,
      limit: 20,
      sortBy: 'created',
      sortOrder: 'desc'
    }
    setFilters(defaultFilters)
    fetchPreferences(defaultFilters)
  }, [fetchPreferences])

  // Navigate to page
  const goToPage = useCallback((page: number) => {
    updateFilters({ page })
  }, [updateFilters])

  // Change page size
  const changePageSize = useCallback((limit: number) => {
    updateFilters({ page: 1, limit })
  }, [updateFilters])

  // Load preferences on session change or filter change
  useEffect(() => {
    if (session?.accessToken) {
      fetchPreferences()
    }
  }, [session?.accessToken])

  return {
    // Data
    preferences,
    pagination,
    loading,
    error,
    filters,
    
    // Actions
    fetchPreferences,
    createPreference,
    updatePreference,
    deletePreference,
    getPreferenceById,
    searchPreferences,
    getPreferencesByCategory,
    bulkDeletePreferences,
    bulkUpdatePreferences,
    restorePreference,
    
    // Filter management
    updateFilters,
    resetFilters,
    goToPage,
    changePageSize,
    
    // Computed values
    hasPreferences: preferences.length > 0,
    hasNextPage: pagination.page < pagination.pages,
    hasPreviousPage: pagination.page > 1,
  }
}