import validateCompositionSource from './source-validator';

describe('validateCompositionSource', () => {
  it('returns valid for correct composition object', () => {
    const validSource = {
      type: 'composition',
      elements: [
        {
          type: 'text'
        },
        {
          type: 'image'
        }
      ]
    }
    const result = validateCompositionSource(validSource);
    expect(result).toEqual({ isValid: true, error: null });
  });

  it('returns invalid for missing type', () => {
    const result = validateCompositionSource({});
    expect(result.isValid).toBe(false);
    expect(result.error).toBeTruthy();
  });

  it('returns invalid for wrong type value', () => {
    const result = validateCompositionSource({ type: 'not-composition' });
    expect(result.isValid).toBe(false);
    expect(result.error).toBeTruthy();
  });

  it('returns invalid for non-object input', () => {
    const result = validateCompositionSource('string');
    expect(result.isValid).toBe(false);
    expect(result.error).toBeTruthy();
  });

  it('returns invalid if no elements array', () => {
    const result = validateCompositionSource({ type: 'composition' });
    expect(result.isValid).toBe(false);
    expect(result.error).toBeTruthy();
  });

  it('returns invalid if no elements are not element objects', () => {
    const result = validateCompositionSource({
      type: 'composition',
      elements: [{ type: 'invalid' }, { type: 'text' }]
    });
    expect(result.isValid).toBe(false);
    expect(result.error).toBeTruthy();
  });

  it('returns invalid if fewer than two element objects', () => {
    const result = validateCompositionSource({
      type: 'composition',
      elements: [{ type: 'text' }]
    });
    expect(result.isValid).toBe(false);
    expect(result.error).toBeTruthy();
  });
});