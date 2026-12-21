"use strict";

class Point3D
{
    /**
    * Porting the `Point3D.cs` class to JavaScript.
    * The goal is to visualize the helio-, geo- and topocentric solar system in a browser on a tablet,
    * similar to the MayaTzokin application.
    **/

  static POINT3D_VERSION = "v1.0.0";
  static POINT3D_DATE    = "10.07.2026";


  static PolarAngleType =
    {
      DEGREE: "Degree",
      RADIAN: "Radian"
    };


  // Transformation parameters as static class variables
  // Matrices are recalculated only when transformation parameters change
  static #m_phiDegRotAxisX      = 0.0;  // Rotation angle around the X-axis
	static #m_phiDegRotAxisY      = 0.0;  // Rotation angle around the Y-axis
  static #m_phiDegRotAxisZ      = 0.0;  // Rotation angle around the Z-axis
  static #m_offsetX             = 0.0;  // Displacement in the X-direction
  static #m_offsetY             = 0.0;  // Displacement in the Y-direction
  static #m_perspectiveDistance = 0.0;  // Value must be chosen to be large enough so that Z is never 0
  static #m_perspectiveStrength = 0.0;  // Determines the intensity of the perspective distortion
  static #m_nbrOfDecimals       = 2;    // Number of decimal places for output (e.g., for TXfixStr)

  // Internal intermediate values
	static #m_phiArcX_Cos         = 0.0;  // Precalculated value to avoid redundant computation
	static #m_phiArcX_Sin         = 0.0;
	static #m_phiArcY_Cos         = 0.0;
	static #m_phiArcY_Sin         = 0.0;
	static #m_phiArcZ_Cos         = 0.0;
	static #m_phiArcZ_Sin         = 0.0;

	// Internal matrices
  static #m_translation           = [];
  static #m_rotationX             = [];
  static #m_rotationY             = [];
  static #m_rotationZ             = [];
  static #m_matrixCombined        = [];
  static #m_projectionOrthograpic = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 0], [0, 0, 0, 1]];
  static #m_vectorTransformed     = [0, 0, 0, 0];
  // const my2DArray = Array.from(Array(rows), () => new Array(columns).fill(0));

  static #m_transformCount             = 0;   // Corresponds (as closely as possible) to the number of points created
  static #m_recalculateTransformMatrix = true;


  static set PhiDegRotAxisX(value)
  {
    this.#m_phiDegRotAxisX = value;
    this.#m_recalculateTransformMatrix = true;
  }

  static set PhiDegRotAxisY(value)
  {
    this.#m_phiDegRotAxisY = value;
    this.#m_recalculateTransformMatrix = true;
  }

  static set PhiDegRotAxisZ(value)
  {
    this.#m_phiDegRotAxisZ = value;
    this.#m_recalculateTransformMatrix = true;
  }

  static set  TranslationHorizontal(value)
  {
    this.#m_offsetX = value;
    this.#m_recalculateTransformMatrix = true;
  }

  static set  TranslationVertical(value)
  {
    this.#m_offsetY = value;
    this.#m_recalculateTransformMatrix = true;
  }


  static set  PerspectiveDistance(value)
  {
    this.#m_perspectiveDistance = value;
  }

  static set  PerspectiveStrength(value)
  {
    this.#m_perspectiveStrength = value;
  }

  static set NbrOfDecimalsFixStr(value)
  {
    if (value >= 0)
    {
      this.#m_nbrOfDecimals = value;
    }
  }



  // Resulting coordinates, etc
  static get TransformCount()
  {
    return this.#m_transformCount;
  }

  static set TransformCount(value)
  {
    this.#m_transformCount = value;
  }

  get TX()
  {
    return this.#m_tx;
  }

  get TY()
  {
    return this.#m_ty;
  }

  get TZ()
  {
    return this.#m_tz;
  }


  // Output as a fixed-precision string (fixedString) is primarily intended for
  // generating SVG strings, ensuring the total SVG string size remains manageable.
  get TXfixStr()
  {
    return this.#m_tx.toFixed(Point3D.#m_nbrOfDecimals);
  }

  get TYfixStr()
  {
    return this.#m_ty.toFixed(Point3D.#m_nbrOfDecimals);
  }

  get TZfixStr()
  {
    return this.#m_tz.toFixed(Point3D.#m_nbrOfDecimals);
  }


    // static set  RecalculateTransformMatrix(value)
    // {
    //   this.#m_recalculateTransformMatrix = value;
    // }

    // static get RecalculateTransformMatrix()
    // {
    //   return this.#m_recalculateTransformMatrix;
    // }


  // Public variables
  X = 0.0;    // X-coordinate in a Cartesian system
  Y = 0.0;    // Y-coordinate in a Cartesian system
  Z = 0.0;    // Z-coordinate in a Cartesian system
  W = 0.0;    // W-component for homogeneous coordinates
  PointName    = "";    // The name is used in the ToString() method and can also be helpful for conditional breakpoints
  PolarAngle   = 0.0;
  PollarRadius = 0.0;

  // Result values ​​after transformation
	#m_tx = 0.0;    // Transformed X-coordinate of the point
	#m_ty = 0.0;    // Transformed Y-coordinate of the point
	#m_tz = 0.0;    // Transformed Z-coordinate of the point



  constructor(p_pointName)
  {
    this.PointName = (this.isNullOrUndefined(p_pointName)) ? "" : p_pointName;
    // console.log(this.PointName);
  }


  // Since JavaScript does not support constructor overloading, values are set via dedicated initialization functions
  initPointFromXYZ(p_x, p_y, p_z)
  {
    this.X = (this.isNullOrUndefined(p_x)) ? 0.0 : p_x;
    this.Y = (this.isNullOrUndefined(p_y)) ? 0.0 : p_y;
    this.Z = (this.isNullOrUndefined(p_z)) ? 0.0 : p_z;
    this.W = 1.0;
  }

  initPointFromXYZW(p_x, p_y, p_z, p_w)
  {
    this.X = (this.isNullOrUndefined(p_x)) ? 0.0 : p_x;
    this.Y = (this.isNullOrUndefined(p_y)) ? 0.0 : p_y;
    this.Z = (this.isNullOrUndefined(p_z)) ? 0.0 : p_z;
    this.W = (this.isNullOrUndefined(p_w)) ? 1.0 : p_w;
  }

  initPointFromPolar(p_polarAngleType, p_polarAngle, p_radius, p_z)
  {
    let l_polarAngleDeg = 0.0;
    let l_polarDistance = 0.0;
    let l_phiArc        = 0.0;

    if (p_polarAngleType === Point3D.PolarAngleType.DEGREE)
    {
      l_polarAngleDeg = p_polarAngle;
      l_phiArc        = p_polarAngle * Math.PI / 180.0;
    }
    else if (p_polarAngleType === Point3D.PolarAngleType.RADIAN)
    {
      l_polarAngleDeg = p_polarAngle * 180.0 / Math.PI;
      l_phiArc        = p_polarAngle;
    }

    l_polarDistance = (this.isNullOrUndefined(p_radius)) ? 1.0 : p_radius;

    this.X = Math.cos(l_phiArc) * l_polarDistance;
    this.Y = Math.sin(l_phiArc) * l_polarDistance;
    this.Z = (this.isNullOrUndefined(p_z)) ? 0.0 : p_z;
    this.W = 1.0;
  }


  // Transforms the current point using the provided matrix
  // If p_overwriteXY is true, the X/Y/Z coordinates are overwritten and become equal to TX/TY/TZ
  Transform(p_matrix, p_overwriteXYZ)
  {
      let l_status = false;

			try
			{
        let l_matrix1Rows = p_matrix.length;
        let l_matrix1Cols = p_matrix[0].length;

        if ((l_matrix1Rows !== 4) || (l_matrix1Cols !== 4))
        {
          l_status = false;
        }
        else
        {
          Point3D.#m_vectorTransformed = this.MatrixMultiply(p_matrix, this.ToMatrix());

          if (p_overwriteXYZ)
          {
            this.X = Point3D.#m_vectorTransformed[0][0];
            this.Y = Point3D.#m_vectorTransformed[1][0];
            this.Z = Point3D.#m_vectorTransformed[2][0];
          }

          this.#m_tx = Point3D.#m_vectorTransformed[0][0];
          this.#m_ty = Point3D.#m_vectorTransformed[1][0];
          this.#m_tz = Point3D.#m_vectorTransformed[2][0];
        }
		}
		catch (exc)
		{
      console.log(exc.message);
		}

    return l_status;
  }


  // Transforms the current point by applying displacement, rotation, and projection
	Transform()
	{
    let l_toRadian = Math.PI / 180;
    let l_divisor  = 1.0;

		try
    {
      Point3D.#m_transformCount++;

			if (Point3D.#m_recalculateTransformMatrix)
			{
        Point3D.#m_recalculateTransformMatrix = false;

        // console.log(Point3D.#m_transformCount);
        // console.log(Point3D.#m_recalculateTransformMatrix);

        Point3D.#m_phiArcX_Cos = Math.cos(Point3D.#m_phiDegRotAxisX * l_toRadian);
        Point3D.#m_phiArcX_Sin = Math.sin(Point3D.#m_phiDegRotAxisX * l_toRadian);
        Point3D.#m_phiArcY_Cos = Math.cos(Point3D.#m_phiDegRotAxisY * l_toRadian);
        Point3D.#m_phiArcY_Sin = Math.sin(Point3D.#m_phiDegRotAxisY * l_toRadian);
        Point3D.#m_phiArcZ_Cos = Math.cos(Point3D.#m_phiDegRotAxisZ * l_toRadian);
        Point3D.#m_phiArcZ_Sin = Math.sin(Point3D.#m_phiDegRotAxisZ * l_toRadian);

        // Calculation of the combined matrix for translation and rotation
        if (Point3D.#m_perspectiveStrength > 0.0)
        {
          Point3D.#m_translation = [[1, 0, 0, Point3D.#m_offsetX], [0, 1, 0, Point3D.#m_offsetY], [0, 0, -1, 0], [0, 0, 0, 1]];
        }
        else
        {
            Point3D.#m_translation = [[1, 0, 0, Point3D.#m_offsetX], [0, 1, 0, Point3D.#m_offsetY], [0, 0, 1, 0], [0, 0, 0, 1]];
        }

        // this.PrintMatrix("m_translation", Point3D.#m_translation);

        Point3D.#m_rotationX = [[1, 0, 0, 0], [0, Point3D.#m_phiArcX_Cos, -Point3D.#m_phiArcX_Sin, 0], [0, Point3D.#m_phiArcX_Sin, Point3D.#m_phiArcX_Cos, 0], [0, 0, 0, 1]];

        Point3D.#m_rotationY = [[Point3D.#m_phiArcY_Cos, 0, Point3D.#m_phiArcY_Sin, 0], [0, 1, 0, 0], [-Point3D.#m_phiArcY_Sin, 0, Point3D.#m_phiArcY_Cos, 0], [0, 0, 0, 1]];

        Point3D.#m_rotationZ = [[Point3D.#m_phiArcZ_Cos, -Point3D.#m_phiArcZ_Sin, 0, 0], [Point3D.#m_phiArcZ_Sin, Point3D.#m_phiArcZ_Cos, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];


        Point3D.#m_matrixCombined = this.MatrixMultiply(Point3D.#m_translation, Point3D.#m_rotationX);
        // this.PrintMatrix("MatrixMultiply(m_translation, m_rotationX)", Point3D.#m_matrixCombined);

        if (this.isNullOrUndefined(Point3D.#m_matrixCombined) === false)
        {
            Point3D.#m_matrixCombined = this.MatrixMultiply(Point3D.#m_matrixCombined, Point3D.#m_rotationY);
            // this.PrintMatrix("MatrixMultiply(m_matrixCombined, m_rotationY)", Point3D.#m_matrixCombined);
        }

        if (this.isNullOrUndefined(Point3D.#m_matrixCombined) === false)
        {
            Point3D.#m_matrixCombined = this.MatrixMultiply(Point3D.#m_matrixCombined, Point3D.#m_rotationZ);
            // this.PrintMatrix("MatrixMultiply(m_matrixCombined, m_rotationZ)", Point3D.#m_matrixCombined);
        }
      }


			// Treat the current point as a vector (using this.ToMatrix()) so that it can be multiplied by the matrix
      Point3D.#m_vectorTransformed = this.MatrixMultiply(Point3D.#m_matrixCombined, this.ToMatrix());
      // this.PrintMatrix("MatrixMultiply(m_matrixCombined, this als Matrix)", Point3D.#m_vectorTransformed);


      // Perspective projection via "division by Z" (explanation of the principle in the video "One Formula That Demystifies 3D Graphics")
      if ((Point3D.#m_perspectiveStrength > 0.0) && (Point3D.#m_perspectiveDistance > 0.0))
      {
          l_divisor = 1.0 / (1 + (Point3D.#m_perspectiveStrength * Point3D.#m_vectorTransformed[2][0] / Point3D.#m_perspectiveDistance));
          // Console.WriteLine(l_divisor);
          Point3D.#m_vectorTransformed[0][0] *= l_divisor;
          Point3D.#m_vectorTransformed[1][0] *= l_divisor;
      }


      // Orthographic projection of the resulting coordinates
      this.#m_tx = Point3D.#m_vectorTransformed[0][0];
      this.#m_ty = -Point3D.#m_vectorTransformed[1][0]; // Reflection across the X-axis (differs between the browser and WPF)

      // console.log("Resulting coordinates, TX: " + this.MyRound(this.#m_tx, 3)  + ", TY: " + this.MyRound(this.#m_ty, 3));

		}
		catch (exc)
		{
        console.log(exc.message);
		}
	}


  // --- Matrix functions -----------------------------------------------

  MatrixMultiply(matrix1, matrix2)
  {
    let l_errorMsg    = "";
    let l_matrix      = [];
    let l_matrix1Rows = matrix1.length;
    let l_matrix1Cols = matrix1[0].length;
    let l_matrix2Rows = matrix2.length;
    let l_matrix2Cols = matrix2[0].length;

      try
      {
          // checking if product is defined
          if (l_matrix1Cols !== l_matrix2Rows)
          {
              l_errorMsg = "MatrixMultiply: nbr of cols of matrix1 must match nbr of rows of matrix2";
              console.log(l_errorMsg);
              // if (m_callback !== null) { m_callback(this, l_errorMsg, new ArgumentException()); }
          }
          else
          {
              // creating the final product matrix
              // l_matrix = new double[l_matrix1Rows, l_matrix2Cols];
              l_matrix = Array.from(Array(l_matrix1Rows), () => new Array(l_matrix2Cols).fill(0));

              // looping through matrix 1 rows
              for (let matrix1_row = 0; matrix1_row < l_matrix1Rows; matrix1_row++)
              {
                  // for each matrix 1 row, loop through matrix 2 columns
                  for (let matrix2_col = 0; matrix2_col < l_matrix2Cols; matrix2_col++)
                  {
                      // loop through matrix 1 columns to calculate the dot product
                      for (let matrix1_col = 0; matrix1_col < l_matrix1Cols; matrix1_col++)
                      {
                          l_matrix[matrix1_row][matrix2_col] += matrix1[matrix1_row][matrix1_col] * matrix2[matrix1_col][matrix2_col];
                      }
                  }
              }
          }
			}
			catch (exc)
			{
         console.log(exc.message);
      }

      return l_matrix;
  }


  PrintMatrix(p_name, p_matrix)
  {
    let l_nbrOfRows = p_matrix.length;
    let l_nbrOfCols = p_matrix[0].length;
    let l_tmpBuf    = "";

      l_tmpBuf    = p_name + ", rows: " + l_nbrOfRows + " x cols: " + l_nbrOfCols + "\n";
      // p_matrix.forEach(row => console.log(row.join('\t')));

      for (let ll_rowCount = 0; ll_rowCount < l_nbrOfRows; ll_rowCount++)
      {
        for (let ll_colCount = 0; ll_colCount < l_nbrOfCols; ll_colCount++)
        {
          l_tmpBuf += p_matrix[ll_rowCount][ll_colCount] + "\t";
        }

        l_tmpBuf += "\n";
      }

      return l_tmpBuf;
  }


  // Converts the point contained in this instance into a matrix
  ToMatrix()
  {
    let l_matrix = [[0, 0], [1, 0], [2, 0], [3, 0]];

    l_matrix[0][0] = this.X;
    l_matrix[1][0] = this.Y;
    l_matrix[2][0] = this.Z;
    l_matrix[3][0] = this.W;

    // console.table(l_matrix);

    return l_matrix;
  }


    // --- helper function ----------------------------------------------

    isNullOrUndefined(p_obj)
    {
        return ((p_obj == undefined) || (p_obj == null));
    }

    MyRound(p_number, p_digits)
    {
      let l_tmp = Math.pow(10, p_digits);
      return (Math.round(p_number * l_tmp) / l_tmp);
    }


    // --- Static helper functions --------------------------------------

    // Normalize if the angle is > 360 or < 0 degrees
    static NormalizeAngleArc(p_angleArc)
		{
			let l_angleArc = p_angleArc;

			try
			{
				if (l_angleArc >= 2.0 * Math.PI) { l_angleArc -= (2.0 * Math.PI); }
				if (l_angleArc < 0.0) { l_angleArc = (2.0 * Math.PI) - Math.abs(l_angleArc); }
			}
			catch (exc)
			{
         console.log(exc.message);
			}

			return l_angleArc;

		}   // end of NormalizeAngleArc

		static NormalizeAngleDeg(p_angleDeg)
		{
			let l_angleDeg = p_angleDeg;
			let l_tmpBuf   = "";

			try
			{
				if (l_angleDeg >= 360.0) { l_angleDeg -= (360.0); }
				if (l_angleDeg < 0.0) { l_angleDeg = 360.0 - Math.abs(l_angleDeg); }
			}
			catch (exc)
			{
         console.log(exc.message);
			}

			return l_angleDeg;

		}   // end of NormalizeAngleDeg

		// Calculate the polar angle (in degrees) and the radius from the Cartesian coordinates
		static CalculatePolarAngleDeg(p_x, p_y)
		{
			let l_sinPhi = 0.0;
			let l_phiArc = 0.0;
			let l_radius = 0.0;

			try
			{
				l_radius = Math.sqrt((p_x * p_x) + (p_y * p_y));

				if ((this.isNullOrUndefined(l_radius) === false) && (l_radius > 0.0))
				{
					if ((p_x >= 0) && (p_y >= 0))
					{
						// 1st quadrant
						l_sinPhi = p_y / l_radius;
						l_phiArc = Math.asin(l_sinPhi);
					}
					else if ((p_x < 0) && (p_y >= 0))
					{
						// 2rd quadrant
						l_sinPhi = -p_x / l_radius;
						l_phiArc = Math.asin(l_sinPhi) + (Math.PI / 2.0);
					}
					else if ((p_x <= 0) && (p_y < 0))
					{
						// 3rd quadrant
						l_sinPhi = -p_y / l_radius;
						l_phiArc = Math.asin(l_sinPhi) + Math.PI;
					}
					else if ((p_x > 0) && (p_y <= 0))
					{
						// 4th quadrant
						l_sinPhi = -p_y / l_radius;
						l_phiArc = (2.0 * Math.PI) - Math.asin(l_sinPhi);
					}
				}
				else
				{
					// Radius is 0, therefore the angle is 0 (same behavior as atan2)
					l_phiArc = 0.0;
				}

				// Console.WriteLine("CalculatePolarAngleDeg, phiDeg: {0}", Math.Round(l_phiArc * 180.0 / Math.PI, 2));
			}
			catch (exc)
			{
         console.log(exc.message);
			}

      return { PhiArc: l_phiArc, Radius: l_radius };

		}   // end of CalculatePolarAngleDeg

} // end of class Point3D
