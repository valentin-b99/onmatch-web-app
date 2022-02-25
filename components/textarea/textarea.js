import React, { useEffect } from 'react';

import css from './textarea.module.scss';


const handleAutoResising = onChange => e => {
  const elem = e.target;
  /* We reset height to "0px" for refresh height of input because "scrollHeight" take only the "max height" of input */
  elem.style.height = '0px';
  elem.style.height = `${elem.scrollHeight}px`;

  if (onChange) onChange(e);
};

/**
 * TextArea component. This component is custom textarea input.
 *
 * @param {string} id - Required | It's id of component. This is used for link input and label.
 * @param {string} label - It's label of textarea.
 * @param {string} placeholder - Define if it is a placeholder (and content) or label with animation.
 * @param {string} value - Define the value of textarea.
 * @param {Function} onChange - Define onChange method for get changement.
 * @param {Function} onFocus - Define onFocus method for input.
 * @param {Function} onBlur - Define onBlur method for input.
 * @param {boolean} autofocus - Autofocus property like textarea input.
 * @param {boolean} required - Define if input is required.
 * @param {boolean | string} error - Define if input is error and the message.
 * @param {boolean} disabled - Define if input is disabled.
 * @param {Integer} maxLength - Define the max length of input.
 * @param {Integer} minLine - Define the min height (in lines) of input. This property is used for input resizing.
 * @param {Integer} maxLine - Define the max height (in lines) of input. This property is used for input resizing.
 * @param {boolean} noResize - Define if resizing is allowed.
 * @param {boolean} autoResize - Define if resizing is auto.
 * @param {string} className - Define the className of the wrapper.
*/
const TextArea = ({
  id,
  label,
  placeholder = ' ',
  value,
  onChange,
  onFocus,
  onBlur,
  onKeyDown,
  autofocus,
  required,
  error,
  disabled,
  maxLength,
  minLine = 2,
  maxLine = 10000,
  noResize,
  autoResize,
  className = '',
}, ref) => {
  useEffect(() => {
    setTimeout(() => {
      const elem = document.getElementById(id);
      elem.style.height = '0px';
      elem.style.height = `${elem.scrollHeight}px`;
    }, 50);
  }, []);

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
        <textarea
          id={id}
          className={`${css.textInput} ${noResize ? css.inputNoResize : ''}`}
          autoFocus={autofocus}
          required={required}
          placeholder={placeholder}
          disabled={disabled}
          value={value}
          onChange={autoResize ? handleAutoResising(onChange) : onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          onKeyDown={onKeyDown}
          maxLength={maxLength}
          style={{ minHeight: `${minLine * 25 + 20}px`, maxHeight: `${maxLine * 25 + 20}px` }}
          ref={ref}
        />
        {label && <label htmlFor={id}>{label}</label>}
      </div>
      {error && typeof error === 'string' && (
        <div className={css.errorMessage}>
          {error}
        </div>
      )}
    </>
  );
};

export default React.forwardRef(TextArea);
