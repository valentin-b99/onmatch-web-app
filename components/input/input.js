import React from 'react';

import css from './input.module.scss';


/**
 * TextInput component. This component is custom text input.
 *
 * @param {string} id - Required | It's id of component. This is used for link input and label.
 * @param {string} label - It's label of text input.
 * @param {string} placeholder - Define if it is a placeholder (and content) or label with animation.
 * @param {string} value - Define the value of text input.
 * @param {Function} onChange - Define onChange method for get changement.
 * @param {Function} onFocus - Define onFocus method for input.
 * @param {Function} onBlur - Define onBlur method for input.
 * @param {boolean} autofocus - Autofocus property like textarea input.
 * @param {boolean} required - Define if input is required.
 * @param {boolean | string} error - Define if input is error and the message.
 * @param {boolean} disabled - Define if input is disabled.
 * @param {Integer} maxLength - Define the max length of input.
 * @param {string} type - Define the type of input. Default: text.
 * @param {string} className - Define the classes.
 * @param {function} onKeyDown - Define the function on key is pressed.
 * @param {string} autocomplete - Define the autocomplete status.
*/
const TextInput = ({
  id,
  label,
  placeholder = ' ',
  value,
  onChange,
  onFocus,
  onBlur,
  autofocus,
  required,
  error,
  disabled,
  maxLength,
  type = 'text',
  className = '',
  onKeyDown,
  autocomplete,
}, ref) => {
  // eslint-disable-next-line react/destructuring-assignment
  const handleClick = () => ref?.current?.focus();

  return (
    <>
      <div
        className={`${
          css.inputWrapper
        } ${
          error ? css.inputError : ''
        } ${
          disabled ? css.inputDisabled : ''
        } ${
          className
        }`}
      >
        <input
          type={type}
          id={id}
          className={css.textInput}
          autoFocus={autofocus}
          required={required}
          placeholder={placeholder}
          disabled={disabled}
          value={value}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          maxLength={maxLength}
          onKeyDown={onKeyDown}
          ref={ref}
          autoComplete={autocomplete}
        />
        <label htmlFor={id} onClick={handleClick} aria-hidden="true">
          {label}
        </label>
      </div>
      {error && typeof error === 'string' && (
        <div className={css.errorMessage}>
          {error}
        </div>
      )}
    </>
  );
};

export default React.forwardRef(TextInput);
